import { createServer } from "node:http";
import { Server } from "socket.io";
import { createApp } from "./app";
import { env } from "./config/env";
import { registerChallengeScheduler } from "./services/challenge-scheduler";

const app = createApp();
const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: env.clientOrigin,
    credentials: true
  }
});

io.on("connection", (socket) => {
  socket.emit("challenge:welcome", { message: "Realtime challenge channel connected." });
});

registerChallengeScheduler(io);

server.listen(env.port, () => {
  console.log(`Forma API listening on http://localhost:${env.port}`);
});
