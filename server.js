import app from './src/app.js';
import initSocket  from './src/sockets/socket.server.js';
import { createServer } from "http";
 
 // allow frontend connections from app and passed in the httpserver
const httpServer = createServer(app);

initSocket(httpServer)  // calling socket and passing value



httpServer.listen(3000, () => {
     console.log("Server is running at port 3000");
})

// initSocket(httpServer) → passes that server into your Socket.IO initializer, so Socket.IO can attach itself to the same server and handle WebSocket upgrades.

// This way:

// Express handles normal HTTP requests (GET, POST, etc.).

// Socket.IO attaches on top of the same server to handle real‑time connections.

// Both share the same port (e.g., 3000).