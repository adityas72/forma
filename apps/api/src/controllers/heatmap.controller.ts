import type { Request, Response } from "express";
import { heatmapService } from "../services/heatmap.service";

export const heatmapController = {
  getPrediction(_request: Request, response: Response) {
    response.json(heatmapService.getPrediction());
  }
};
