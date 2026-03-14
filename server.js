const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

let users = {};

io.on("connection", (socket) => {

console.log("user connected");

socket.on("joinRoom", (room) => {

socket.join(room);

});

socket.on("chatMessage", (data) => {

io.to(data.room).emit("message", {
username: data.username,
message
