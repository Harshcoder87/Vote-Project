import express from "express";
import { fileURLToPath } from "url";
import path from "path";



//showing current directory
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
//static mean serv file directly to browser without writing routes of each file
app.use(express.static(path.join(__dirname, 'public')));

// Optional: default route to index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});
export default app;


// import.meta.url → gives you the full URL of the current module file (e.g., file:///C:/project/server.js).

// fileURLToPath(import.meta.url) → converts that file URL into a normal file system path (e.g., C:/project/server.js).

// path.dirname(...) → extracts the directory name from that path (e.g., C:/project).