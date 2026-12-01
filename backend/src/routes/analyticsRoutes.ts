import { Request, Response, Router } from "express";
import { getAnalyticsOverview } from "../services/analyticsService.js";

export const analyticsRouter = Router();

analyticsRouter.get("/", (_req: Request, res: Response) => {
  res.json({ success: true, analytics: getAnalyticsOverview() });
});
