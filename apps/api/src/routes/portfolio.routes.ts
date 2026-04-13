import { Router } from "express";
import { portfolioController } from "../controllers/portfolio.controller";

export const portfolioRouter = Router();

portfolioRouter.get("/:username", portfolioController.getPortfolio);
