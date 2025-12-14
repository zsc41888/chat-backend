const express = require('express');
const app = express();
const http = require('http');
const server = http.createServer(app);
const { Server } = require("socket.io");
const cors = require('cors');

app.use(cors()); // 允许跨域，防止报错

// 创建 Socket.io 服务，允许所有来源访问（方便你测试）
const io = new Server(server, {
  cors: {
    origin: "*", // 允许任何网站连接这个后端
    methods: ["GET", "POST"]
  }
});

// 当有人连接时
io.on('connection', (socket) => {
  console.log('一个用户连接了');

  // 当收到 'chat message' 事件（前端发来的消息）
  socket.on('chat message', (msg) => {
    // 广播给所有人（包括发送者自己）
    io.emit('chat message', msg);
  });

  // 当用户断开
  socket.on('disconnect', () => {
    console.log('用户断开连接');
  });
});

// Render 会提供一个 PORT 环境变量，如果没有就用 3000
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`服务器正在运行，端口: ${PORT}`);
});