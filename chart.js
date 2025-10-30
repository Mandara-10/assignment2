const WebSocket = require('ws');

// Create WebSocket server on port 3003
const chatServer = new WebSocket.Server({ port: 3003 });

let messages = [];

chatServer.on('connection', (ws) => {
  console.log('A new client connected!');
  ws.send('Welcome to the chat server!');

  // When a message is received from a client
  ws.on('message', (message) => {
    console.log(`Someone sent: ${message}`);
    messages.push(message.toString());

    // Broadcast message to all connected clients
    chatServer.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(`User: ${message}`);
      }
    });
  });

  // When a client disconnects
  ws.on('close', () => {
    console.log('A client disconnected');
  });
});

console.log('WebSocket server is running on ws://localhost:3003');
