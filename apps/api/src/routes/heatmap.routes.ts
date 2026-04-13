import { Router } from "express";
import { heatmapController } from "../controllers/heatmap.controller";

export const heatmapRouter = Router();

heatmapRouter.get("/sample", heatmapController.getPrediction);
