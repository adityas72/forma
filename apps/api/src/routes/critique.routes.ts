import { Router } from "express";
import { critiqueController } from "../controllers/critique.controller";

export const critiqueRouter = Router();

critiqueRouter.get("/sample", critiqueController.getSampleCritique);
critiqueRouter.post("/analyze", critiqueController.analyzeDesign);
critiqueRouter.get("/stream", critiqueController.streamCritique);
