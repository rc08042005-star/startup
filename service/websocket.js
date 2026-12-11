const { WebSocketServer, WebSocket } = require('ws');

let wss;

function initializeWebSocket(server) {
  wss = new WebSocketServer({
    server,
    path: '/ws',
    maxPayload: 4096,
  });

  wss.on('connection', (socket) => {
    console.log('WebSocket client connected');

    socket.subscribed = false;

    socket.on('message', (message) => {
      try {
        const data = JSON.parse(message.toString());

        if (data.type === 'subscribe') {
          socket.subscribed = true;

          socket.send(JSON.stringify({
            type: 'subscribed',
            message: 'Connected to live activity',
          }));
        }
      } catch {
        console.error('Invalid WebSocket message');
      }
    });

    socket.on('error', console.error);

    socket.on('close', () => {
      console.log('WebSocket client disconnected');
    });
  });
}

function broadcastActivity(message) {
  if (!wss) return;

  const data = JSON.stringify({
    type: 'activity',
    message,
  });

  for (const client of wss.clients) {
    if (client.readyState === WebSocket.OPEN &&
        client.subscribed) {
      client.send(data);
    }
  }
}

module.exports = {
  initializeWebSocket,
  broadcastActivity,
};
