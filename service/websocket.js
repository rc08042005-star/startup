
const { WebSocketServer, WebSocket } = require('ws');

let wss;

function initializeWebSocket(server) {
  wss = new WebSocketServer({
    server,
    path: '/ws',
  });

  wss.on('connection', (socket) => {
    console.log('WebSocket client connected');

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
    if (client.readyState === WebSocket.OPEN) {
      client.send(data);
    }
  }
}

module.exports = {
  initializeWebSocket,
  broadcastActivity,
};
