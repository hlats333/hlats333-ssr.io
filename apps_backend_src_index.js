const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("School Staff Ride backend running"));

// TODO: Add authentication, ride requests, driver matching, payments, etc.

io.on("connection", (socket) => {
  console.log("a user connected:", socket.id);
  // TODO: Real-time ride updates and messaging
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});