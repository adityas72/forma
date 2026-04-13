import type { Request, Response } from "express";
import { caseStudyService } from "../services/case-study.service";

export const caseStudyController = {
  getTemplate(_request: Request, response: Response) {
    response.json(caseStudyService.getTemplate());
  }
};
