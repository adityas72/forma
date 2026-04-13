import { Router } from "express";
import { caseStudyController } from "../controllers/case-study.controller";

export const caseStudyRouter = Router();

caseStudyRouter.get("/template", caseStudyController.getTemplate);
