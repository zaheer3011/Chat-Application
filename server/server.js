import express from "express";
import cors from "cors";
import "dotenv/config";
import http from "http";
import { connectDB } from "./lib/db.js";
import userRouter from "./Routes/userRoutes.js";
import messageRouter from "./Routes/messageRoutes.js";
import {Server } from "socket.io"



// create express app and HTTP Server
const app = express();
const server = http.createServer(app);

// initialize socket.io server
export const lo = new Server(server, {
    cors: {origin: "*"}
})

// store online users
export const userSocketMap = {}; // {userId, setUserId}

// Socket io connection handler
lo.on("connection", (socket) => {
    const userId = socket.handshake.query.userId;
    console.log("User connected", userId);

    if(userId) userSocketMap[userId] = socket.id;

    // Emit online users to all connected client
    lo.emit("getOnlineUsers", Object.keys(userSocketMap));

    socket.on("disconnect", () => {
        console.log("User Disconnected", userId);
        delete userSocketMap[userId];
        lo.emit("getOnlineUsers", Object.keys(userSocketMap))
    })
    
})

// Middleware setup
app.use(express.json({limit: "4mb"}));
app.use(cors());

app.use('/api/status', (req, res) => res.send("Server is Live"));
app.use('/api/auth', userRouter)
app.use('/api/messages', messageRouter)


await connectDB();

const PORT = process.env.PORT || 5000;
server.listen(PORT, ()=> console.log("Server is running on PORT : " + PORT));