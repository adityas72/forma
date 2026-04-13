import type { Request, Response } from "express";
import { challengeService } from "../services/challenge.service";

export const challengeController = {
  listChallenges(_request: Request, response: Response) {
    response.json(challengeService.listChallenges());
  },

  submitVote(request: Request, response: Response) {
    response.json(challengeService.submitVote(String(request.body.challengeId ?? "")));
  }
};
