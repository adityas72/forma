import { Router } from "express";
import { challengeController } from "../controllers/challenge.controller";

export const challengeRouter = Router();

challengeRouter.get("/", challengeController.listChallenges);
challengeRouter.post("/vote", challengeController.submitVote);
