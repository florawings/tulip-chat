const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.json());
app.use(express.static("public"));

mongoose.connect("mongodb+srv://epffoportal_db_user:wAaE19Wqq3XFMbJH@cluster0.mighbsf.mongodb.net/tulipchat");

const messageSchema = new mongoose.Schema({
  username: String,
  room: String,
  message: String,
  time: { type: Date, default: Date.now }
});

const Message = mongoose.model("Message", messageSchema);

io.on("connection", (socket) => {
  console.log("User connected");

  socket.on("joinRoom", (room) => {
    socket.join(room);
  });

  socket.on("chatMessage", async (data) => {
    const msg = new Message(data);
    await msg.save();
    io.to(data.room).emit("message", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/chat.html"));
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
