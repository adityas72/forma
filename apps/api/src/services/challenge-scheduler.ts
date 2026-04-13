import cron from "node-cron";
import type { Server } from "socket.io";

export function registerChallengeScheduler(io: Server) {
  cron.schedule("0 9 * * 1", () => {
    io.emit("challenge:published", {
      message: "A new weekly design challenge is now live."
    });
  });
}
