import { Server } from "socket.io";

const vote  = {
     yes: 0,
      no : 0
}
export default function initSocket(httpServer){

// Attach socket.io to the same server

  const io = new Server (httpServer);
//   This listens for new WebSocket connections from clients (e.g., browsers using socket.io-client).

// Each client gets a socket object representing its connectio
  
io.on('connection', (socket) =>{   //(socket ) show the every individual user connected
    console.log("A user connected", socket.id);
    
     // Listen for vote events
  socket.on("vote_yes", () => {     
    
     if(sockets.includes(socket.id)){
      return;
     }

    vote.yes++;
    io.emit("vote_update", vote); // broadcast updated counts
  
  
  sockets.push(socket.id);
  });

  socket.on("vote_no", () => {

   if(sockets.includes(socket.id)){
      return;
     }


    vote.no++;
    io.emit("vote_update", vote);
     sockets.push(socket.id); //if everything correct then push the id 
  });

    
   
     socket.on('disconnect', () =>{
         console.log('A user disconnected');
     })
   
   })
}
