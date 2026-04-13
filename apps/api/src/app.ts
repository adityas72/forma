import cors from "cors";
import express from "express";
import { apiRouter } from "./routes";
import { errorHandler } from "./middleware/error-handler";

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: true,
      credentials: true
    })
  );
  app.use(express.json({ limit: "5mb" }));
  app.use(express.urlencoded({ extended: true }));

  app.get("/health", (_request, response) => {
    response.json({ ok: true, service: "forma-api" });
  });

  app.use("/api", apiRouter);
  app.use(errorHandler);

  return app;
}
