require("dotenv").config();
const app = require("./src/app");
const { createServer } = require("http");
const { Server } = require("socket.io");
const generatResponce = require("./src/service/ai.service");

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors:{
    origin:"http://localhost:5173"
  }
});

const chatHistory = [];   // this array crated for the short term memory for use

io.on("connection", (socket) => {
  //connect 1 first one event
  console.log("user connected the scoket io");

  socket.on("disconnect", () => {
    // built in events 2 second one
    console.log("dissconncted the user");
  });

  //custom events
  // ai-message
  socket.on("ai-message", async (data) => {
    console.log("revice on the data", data);

    chatHistory.push({
      role: "user",
      parts: [{ text: data }],
    });

    const mama = await generatResponce(chatHistory);

    chatHistory.push({
      role: "model",
      parts: [{ text: mama }],
    });

    socket.emit("ai-message-response", mama);

  });
});

httpServer.listen(3000, () => {
  console.log("server running on the port 3000");
});
