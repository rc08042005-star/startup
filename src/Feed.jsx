
import { useState, useEffect } from 'react';



async function apiRequest(path, options = {}) {
  const response = await fetch(path, options);

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || 'Request failed');
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export default function Feed({ username }) {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [message, setMessage] = useState('');

  const [dailyQuote, setDailyQuote] = useState(null);
  const [quoteError, setQuoteError] = useState(false);

  const [editingPostId, setEditingPostId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  const [commentInputs, setCommentInputs] = useState({});
  const [activeComments, setActiveComments] = useState({});

  const [activities, setActivities] = useState([
    'Welcome to the Kaiwa community!',
  ]);

  // Load posts from the Express backend
  useEffect(() => {
    apiRequest('/api/posts')
      .then((data) => setPosts(data))
      .catch((error) => setMessage(error.message));
  }, []);

  // Load a random quote from a third-party API
  useEffect(() => {
    async function fetchQuote() {
      try {
        const response = await fetch(
          'https://dummyjson.com/quotes/random'
        );

        if (!response.ok) {
          throw new Error('Failed to fetch quote');
        }

        const data = await response.json();
        setDailyQuote(data);
      } catch (error) {
        console.error('Quote API error:', error);
        setQuoteError(true);
      }
    }

    fetchQuote();
  }, []);

  // Receive real-time activity through WebSocket
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    let socket;
    let retry;
    let stopped = false;

    function connect() {
      const protocol =
        window.location.protocol === 'https:' ? 'wss:' : 'ws:';

      socket = new WebSocket(
        `${protocol}//${window.location.host}/ws`
      );

      socket.onopen = () => {
        socket.send(JSON.stringify({
          type: 'subscribe',
        }));

        apiRequest('/api/posts')
          .then(setPosts)
          .catch(console.error);
      };

      socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);

          if (data.type === 'subscribed') {
            setConnected(true);
          }

          if (data.type === 'activity') {
            setActivities((previous) =>
              [data.message, ...previous].slice(0, 5)
            );

            apiRequest('/api/posts')
              .then(setPosts)
              .catch(console.error);
          }
        } catch (error) {
          console.error('WebSocket error:', error);
        }
      };

      socket.onclose = () => {
        if (!stopped) {
          setConnected(false);
          retry = setTimeout(connect, 3000);
        }
      };

      socket.onerror = () => socket.close();
    }

    connect();

    return () => {
      stopped = true;
      clearTimeout(retry);
      if (socket) socket.close();
    };
  }, []);

  async function handlePublish(event) {
    event.preventDefault();

    if (!username) {
      setMessage('Please log in to publish.');
      return;
    }

    if (!title.trim() || !content.trim()) {
      setMessage('Please enter a title and content.');
      return;
    }

    try {
      const newPost = await apiRequest('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, content }),
      });

      setPosts((previous) => [newPost, ...previous.filter((post) => post.id !== newPost.id)]);

      setTitle('');
      setContent('');
      setMessage('Your post was published successfully!');


    } catch (error) {
      setMessage(error.message);
    }
  }

  async function handleLike(postId) {
    if (!username) {
      setMessage('Please log in to like posts.');
      return;
    }

    try {
      const updatedPost = await apiRequest(
        `/api/posts/${postId}/like`,
        {
          method: 'POST',
        }
      );

      setPosts((previous) =>
        previous.map((post) =>
          post.id === postId ? updatedPost : post
        )
      );
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function handleDelete(postId) {
    try {
      await apiRequest(`/api/posts/${postId}`, {
        method: 'DELETE',
      });

      setPosts((previous) =>
        previous.filter((post) => post.id !== postId)
      );

      setMessage('Post deleted successfully.');
    } catch (error) {
      setMessage(error.message);
    }
  }

  function startEditing(post) {
    if (post.author !== username) return;

    setEditingPostId(post.id);
    setEditTitle(post.title);
    setEditContent(post.content);
  }

  async function saveEditedPost(postId) {
    if (!editTitle.trim() || !editContent.trim()) {
      setMessage('Title and content cannot be empty.');
      return;
    }

    try {
      const updatedPost = await apiRequest(
        `/api/posts/${postId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            title: editTitle,
            content: editContent,
          }),
        }
      );

      setPosts((previous) =>
        previous.map((post) =>
          post.id === postId ? updatedPost : post
        )
      );

      setEditingPostId(null);
      setMessage('Post updated successfully!');
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function handleComment(postId) {
    if (!username) {
      setMessage('Please log in to comment.');
      return;
    }

    const text = commentInputs[postId]?.trim();

    if (!text) {
      setMessage('Please enter a comment.');
      return;
    }

    try {
      const updatedPost = await apiRequest(
        `/api/posts/${postId}/comment`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ text }),
        }
      );

      setPosts((previous) =>
        previous.map((post) =>
          post.id === postId ? updatedPost : post
        )
      );

      setCommentInputs((previous) =>
        previous.map ? previous : {
          ...previous,
          [postId]: '',
        }
      );

      setMessage('Comment added!');
    } catch (error) {
      setMessage(error.message);
    }
  }

  function toggleComments(postId) {
    setActiveComments((previous) => ({
      ...previous,
      [postId]: !previous[postId],
    }));
  }

  return (
    <main>
      <section>
        <h2>Welcome, {username || 'Guest'}</h2>
        <p>
          Discover thoughts, ideas and articles from all communities.
        </p>
      </section>

      <section id="create-post">
        <h2>Create a Post</h2>

        <form onSubmit={handlePublish}>
          <label htmlFor="post-title">Post Title</label>
          <br />

          <input
            type="text"
            id="post-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter a title"
            required
          />

          <br />
          <br />

          <label htmlFor="post-content">Post Content</label>
          <br />

          <textarea
            id="post-content"
            rows="5"
            cols="40"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="Share your thoughts here"
            required
          />

          <br />
          <br />

          <button
            type="submit"
            className="btn btn-primary"
            disabled={!username}
          >
            Publish Post
          </button>

          {!username && (
            <p>Please log in to publish posts.</p>
          )}

          {message && <p role="status">{message}</p>}
        </form>
      </section>

      <hr />

      <section>
        <h2>Recent Posts ({posts.length})</h2>

        {posts.length === 0 && (
          <p>No posts yet. Be the first to publish!</p>
        )}

        {posts.map((post) => {
          const likes = post.likes || [];
          const comments = post.comments || [];
          const isOwner =
            username && post.author === username;

          return (
            <article className="post" key={post.id}>
              {editingPostId === post.id ? (
                <div>
                  <h3>Edit Post</h3>

                  <input
                    type="text"
                    value={editTitle}
                    onChange={(event) =>
                      setEditTitle(event.target.value)
                    }
                    aria-label="Edit post title"
                  />

                  <br />
                  <br />

                  <textarea
                    rows="5"
                    cols="40"
                    value={editContent}
                    onChange={(event) =>
                      setEditContent(event.target.value)
                    }
                    aria-label="Edit post content"
                  />

                  <br />
                  <br />

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => saveEditedPost(post.id)}
                  >
                    Save Changes
                  </button>

                  {' '}

                  <button
                    type="button"
                    className="btn btn-outline-primary"
                    onClick={() => setEditingPostId(null)}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <>
                  <h3>{post.title}</h3>
                  <p>Posted by {post.author}</p>
                  <p>{post.content}</p>

                  {post.image && (
                    <img
                      src={post.image}
                      alt="Kaiwa post illustration"
                      width="300"
                    />
                  )}

                  <br />

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => handleLike(post.id)}
                    disabled={!username}
                  >
                    {username && likes.includes(username)
                      ? 'Unlike'
                      : 'Like'} ({likes.length})
                  </button>

                  {' '}

                  <button
                    type="button"
                    className="btn btn-outline-primary"
                    onClick={() => toggleComments(post.id)}
                  >
                    Comments ({comments.length})
                  </button>

                  {' '}

                  {isOwner && (
                    <>
                      <button
                        type="button"
                        className="btn btn-outline-primary"
                        onClick={() => startEditing(post)}
                      >
                        Edit
                      </button>

                      {' '}

                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => handleDelete(post.id)}
                      >
                        Delete
                      </button>
                    </>
                  )}

                  {activeComments[post.id] && (
                    <div>
                      <h4>Comments</h4>

                      {comments.length === 0 && (
                        <p>No comments yet.</p>
                      )}

                      {comments.map((comment) => (
                        <p key={comment.id}>
                          <strong>{comment.author}:</strong>{' '}
                          {comment.text}
                        </p>
                      ))}

                      <input
                        type="text"
                        placeholder="Write a comment..."
                        value={commentInputs[post.id] || ''}
                        onChange={(event) =>
                          setCommentInputs((previous) => ({
                            ...previous,
                            [post.id]: event.target.value,
                          }))
                        }
                      />

                      {' '}

                      <button
                        type="button"
                        className="btn btn-primary"
                        disabled={!username}
                        onClick={() => handleComment(post.id)}
                      >
                        Add Comment
                      </button>
                    </div>
                  )}
                </>
              )}

              <hr />
            </article>
          );
        })}
      </section>

      <section>
        <h2>Daily Quote</h2>

        {dailyQuote ? (
          <blockquote>
            <p>"{dailyQuote.quote}"</p>
            <footer>— {dailyQuote.author}</footer>
          </blockquote>
        ) : quoteError ? (
          <p>Unable to load today's quote.</p>
        ) : (
          <p>Loading quote...</p>
        )}
      </section>

      <hr />

      <section>
        <h2>Live Activity</h2>

        <p>
          {connected ? 'Connected — receiving live updates' : 'Connecting to live activity...'}
        </p>

        <ul>
          {activities.map((activity, index) => (
            <li key={index}>{activity}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
