import { NextFunction, Request, Response, Router } from "express";
import { ApiError } from "../middleware/errorHandler.js";
import { listRoadmaps, toggleRoadmapMilestone } from "../services/learningService.js";

export const roadmapRouter = Router();

function resolveUserId(req: Request): string {
  return (req.headers["x-user-id"] as string) || "demo-student";
}

roadmapRouter.get("/", (req: Request, res: Response) => {
  const roadmaps = listRoadmaps(resolveUserId(req));
  res.json({ success: true, roadmaps });
});

roadmapRouter.post(
  "/:slug/milestones/:milestoneId/toggle",
  (req: Request, res: Response, next: NextFunction) => {
    const result = toggleRoadmapMilestone(
      resolveUserId(req),
      req.params.slug,
      req.params.milestoneId
    );
    if (!result) return next(new ApiError(404, "Roadmap or milestone not found"));
    res.json({ success: true, ...result });
  }
);
