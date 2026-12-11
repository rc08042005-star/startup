# Kaiwa

T8WBVMdbG2CKOsBP

simon
wuQEDXv4bg23mCVt

[My Notes](notes.md)

Kaiwa is a text-focused communication platform where users can share thoughts, opinions, research, articles, and educational discussions. The application is designed to encourage meaningful written communication rather than focusing on media-heavy features such as videos, audio, or photo sharing.

> [!NOTE]
> This is a template for your startup application. You must modify this `README.md` file for each phase of your development. You only need to fill in the section for each deliverable when that deliverable is submitted in Canvas. Without completing the section for a deliverable, the TA will not know what to look for when grading your submission. Feel free to add additional information to each deliverable description, but make sure you at least have the list of rubric items and a description of what you did for each item.

> [!NOTE]
> If you are not familiar with Markdown then you should review the [documentation](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax) before continuing.


### Elevator pitch

Kaiwa is a text-focused communication platform for sharing thoughts, research, articles, and educational discussions. Users can publish written content, respond to others, and participate in meaningful conversations. Unlike media-heavy social platforms, Kaiwa focuses primarily on writing, discussion, and learning.

### Design
##[Made with Word]
![Kaiwa-Design](kaiwa-design.png) 


##[Made with Figma]
![Kaiwa-Design](login.png) 
![Kaiwa-Design](page.png)

The design shows the basic layout of Kaiwa, including the login page, home feed, post creation area, and user profile. The goal is to keep the interface simple and focused on reading, writing, and interacting with text-based content.



### Key features

Users can register, log in, and log out.
Users can create and publish text-based posts, articles, and discussions.
Users can view posts created by other users.
Users can comment on and respond to other users' posts.
Users can view profiles and interact with other users.
Users can receive real-time updates when new activity occurs.

### Technologies

I am going to use the required technologies in the following ways.

- **HTML** - HTML will be used to create the structure of Kaiwa, including the login page, navigation, feed, posts, profile pages, and forms.
- **CSS** - CSS will be used to style the application and make the layout clean, readable, responsive, and visually appealing on different screen sizes.
- **React** -React will be used to create reusable components such as the login form, post cards, navigation, profile sections, and post creation forms. React routing will also be used to move between different views of the application.
- **Service** -  A backend service will provide endpoints for registering users, logging in, logging out, creating posts, retrieving posts, and managing comments. Kaiwa will also use the [DummyJSON Quotes API](https://dummyjson.com/docs/quotes) as a third-party API to retrieve random quotes that can be displayed as discussion prompts for users.
- **DB/Login** - A database will store user account information, posts, comments, and profile data. Login and authentication will be used so that users can securely access their accounts and create or interact with content.

- **WebSocket** - WebSocket will be used to send real-time updates from the server to connected users. For example, when a new post or comment is created, other users can see the update without refreshing the page.

## 🚀 Specification Deliverable

> [!NOTE]
> Fill in this sections as the submission artifact for this deliverable. You can refer to this [example](https://github.com/webprogramming260/startup-example/blob/main/README.md) for inspiration.

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Git commit requirement)
- [x] Proper use of Markdown
- [x] A concise and compelling elevator pitch
- [x] Description of key features
- [x] Description of how you will use each technology including your 3rd party API and use of WebSocket
- [x] One or more rough sketches of your application. Images must be embedded in this file using Markdown image references.

## 🚀 AWS deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] **Rented EC2 server** - I did not complete this part of the deliverable.
- [x] **Leased domain name** - I did not complete this part of the deliverable.
- [x] **Server accessible** from my domain: [https://yourdomainnamehere.click](https://yourdomainnamehere.click) - I did not complete this part of the deliverable.

## 🚀 HTML deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [ ] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **HTML pages** - I created `index.html` for the homepage and login, `feed.html` for posts and activity, and `profile.html` for user information and posts.
- [x] **Proper HTML element usage** - I used semantic elements including `header`, `nav`, `main`, `section`, `article`, and `footer`, along with forms, labels, inputs, and buttons.
- [x] **Links** - I added navigation links between Home, Feed, and Profile, plus a link to my GitHub repository.
- [x] **Text** - I added a description of Kaiwa, profile information, sample posts, and    explanatory text for upcoming features.
- [x] **3rd party API placeholder** - I added a Daily Quote section to the feed where a future third-party API will provide quotes.
- [x] **Images** - I added `placeholder.png` to the homepage, feed, and profile page.

- [x] **Login placeholder** - I added username and password inputs and login and create-account buttons. The feed displays a demo username.

- [x] **DB data placeholder** - I added example posts to the feed and profile to represent content that will eventually be stored in a database.

- [x] **WebSocket placeholder** - I added a Live Activity section showing example notifications that will eventually update in real time.

## 🚀 CSS deliverable



For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)

- [x] **Visually appealing colors and layout. No overflowing elements.** - I added colors, spacing, styled sections, posts, navigation, buttons, and a consistent layout throughout Kaiwa.

- [x] **Use of a CSS framework** - I added Bootstrap and used Bootstrap classes such as `btn`, `btn-primary`, and `btn-outline-primary`.

- [x] **All visual elements styled using CSS** - I styled the header, navigation, sections, forms, inputs, buttons, posts, profile, images, and footer using CSS.

- [x] **Responsive to window resizing using flexbox and/or grid display** - I used Flexbox and a media query to make the navigation, profile, sections, and page layout responsive on smaller screens.

- [x] **Use of an imported font** - I imported and used the Inter font from Google Fonts.

- [x] **Use of different types of selectors including element, class, ID, and pseudo selectors** - I used element selectors such as `body` and `section`, class selectors such as `.profile` and `.post`, the `#create-post` ID selector, and pseudo selectors such as `:hover` and `:focus`.
## 🚀 React part 1: Routing deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] **Prerequisites** - I converted Simon to React and pushed my code to GitHub. Deployment still needs to be verified.
- [x] **Bundled using Vite** - I converted my Kaiwa website into a React application using Vite. I can run it locally using `npm run dev` and build it using `npm run build`.
- [x] **Components** - I created separate React components for Home, Feed, and Profile. I also used App.jsx to organize the application and kept my original website design.
- [x] **Router** - I implemented React Router to navigate between the Home, Feed, and Profile pages without reloading the entire website.
## 🚀 React part 2: Reactivity deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] **Prerequisites** — I implemented React functionality in my Startup application and made Git commits throughout development. I still need to verify that Simon React Part 2 is deployed and that all prerequisite requirements are completed.

- [x] **All functionality implemented or mocked out** — I added interactive functionality to Kaiwa. Users can log in with a mock login system, log out, create posts, edit and delete their own posts, like and unlike posts, and add comments. Users can also edit their profile information and view their own posts. I used localStorage to save information because the database and backend services will be added in future deliverables. I also added simulated live activity updates.

- [x] **Hooks** — I used React `useState` and `useEffect` hooks throughout the application. `useState` manages login information, posts, comments, likes, profile editing, and other interactive elements. `useEffect` saves and loads information using localStorage and manages the interval for simulated live activity updates.
## 🚀 Service deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

[x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits) - I deployed Simon and pushed my startup project to GitHub with multiple commits.

[x] **Node.js/Express HTTP service** - I created a backend using Node.js and Express and deployed it to AWS.

[x] **Static middleware for frontend** - I used Express static middleware to serve my React frontend and made sure pages work after refreshing.

[x] **Calls to third party endpoints** - I connected the DummyJSON Quotes API to display random quotes on my Feed page.

[x] **Backend service endpoints** - I created endpoints for managing posts, likes, comments, and user accounts.

[x] **Frontend calls service endpoints** - I used fetch requests to connect my React frontend to the backend.

[x] **Supports registration, login, logout, and restricted endpoint** - I implemented user registration, login, logout, and protected endpoints that require authentication.

[x] **Uses BCrypt to hash passwords** - I used bcryptjs to hash passwords during registration and verify them during login.

## 🚀 DB deliverable

### 🚀 DB deliverable

For this deliverable, I completed the following:

✓ **Prerequisites:** I deployed Simon DB to https://simon.kaiwa.click and tested registration and login. I also pushed my Startup project to GitHub with multiple commits.

✓ **MongoDB Atlas:** I created a MongoDB Atlas database and connected it to my Kaiwa backend.

✓ **Stores application data in MongoDB:** I updated my backend to store posts, likes, and comments in MongoDB. The information stays saved even after restarting the server.

✓ **Stores and retrieves credentials in MongoDB:** I implemented user registration and login using MongoDB to store and retrieve user account information.

✓ **Password security:** I used bcryptjs to hash user passwords before storing them in the database.

✓ **Authentication and authorization:** I implemented login, logout, and protected endpoints. Users can create posts, but only the original author can edit or delete their posts.

✓ **Database integration:** I added `database.js` and `dbOperations.js` to manage MongoDB connections and database operations.

✓ **Database configuration:** I stored my MongoDB credentials in `dbConfig.json` and excluded this file from GitHub for security.

✓ **Testing:** I tested user registration, login, posts, likes, comments, and database persistence after restarting the backend.

✓ **Deployment:** I deployed my updated Kaiwa application to https://startup.kaiwa.click.

### What I learned

During this deliverable, I learned how to connect a Node.js and Express backend to MongoDB Atlas. I also learned how to store user information securely, retrieve data from a database, and use authentication to control what users can do.

Using MongoDB helped me understand how a real application can save information permanently instead of losing everything when the server restarts.

## 🚀 WebSocket deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [ ] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [ ] **Backend listens for WebSocket connection** - I did not complete this part of the deliverable.
- [ ] **Frontend makes WebSocket connection** - I did not complete this part of the deliverable.
- [ ] **Data sent over WebSocket connection** - I did not complete this part of the deliverable.
- [ ] **WebSocket data displayed** - I did not complete this part of the deliverable.
- [ ] **Application is fully functional** - I did not complete this part of the deliverable.

## WebSocket Deliverable

- Backend WebSocket server implemented using the ws library.
- React frontend connects to the WebSocket server.
- Real-time notifications for publishing, editing, deleting, liking, and commenting on posts.
- Posts automatically refresh when community activity occurs.
- Simulated activity replaced with actual server events.
- Automatic WebSocket reconnection.
- Tested real-time updates using two browser windows.
