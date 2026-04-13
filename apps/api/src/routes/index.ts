import { Router } from "express";
import { critiqueRouter } from "./critique.routes";
import { portfolioRouter } from "./portfolio.routes";
import { caseStudyRouter } from "./case-study.routes";
import { challengeRouter } from "./challenge.routes";
import { heatmapRouter } from "./heatmap.routes";
import { vaultRouter } from "./vault.routes";

export const apiRouter = Router();

apiRouter.use("/critique", critiqueRouter);
apiRouter.use("/portfolio", portfolioRouter);
apiRouter.use("/case-studies", caseStudyRouter);
apiRouter.use("/challenges", challengeRouter);
apiRouter.use("/heatmap", heatmapRouter);
apiRouter.use("/vault", vaultRouter);
