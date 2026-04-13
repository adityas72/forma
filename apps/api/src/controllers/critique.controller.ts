import type { Request, Response } from "express";
import { critiqueService } from "../services/critique.service";

export const critiqueController = {
  getSampleCritique(_request: Request, response: Response) {
    response.json(critiqueService.getSampleCritique());
  },

  analyzeDesign(request: Request, response: Response) {
    const projectName = String(request.body.projectName ?? "Untitled upload");
    response.json(critiqueService.analyzeDesign(projectName));
  },

  async streamCritique(_request: Request, response: Response) {
    response.setHeader("Content-Type", "text/event-stream");
    response.setHeader("Cache-Control", "no-cache");
    response.setHeader("Connection", "keep-alive");

    const chunks = critiqueService.getCritiqueStream();

    for (const chunk of chunks) {
      response.write(`data: ${JSON.stringify(chunk)}\n\n`);
      await new Promise((resolve) => setTimeout(resolve, 350));
    }

    response.write("event: done\ndata: complete\n\n");
    response.end();
  }
};
