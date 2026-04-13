import type { Request, Response } from "express";
import { portfolioService } from "../services/portfolio.service";

export const portfolioController = {
  getPortfolio(request: Request, response: Response) {
    const username = Array.isArray(request.params.username)
      ? request.params.username[0]
      : request.params.username;
    response.json(portfolioService.getPortfolio(username ?? "designer"));
  }
};
