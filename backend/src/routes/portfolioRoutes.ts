import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import { ApiError } from "../middleware/errorHandler.js";
import {
  getPortfolioByUser,
  getPublicPortfolio,
  savePortfolio,
} from "../services/portfolioService.js";

export const portfolioRouter = Router();

const portfolioSchema = z.object({
  username: z.string().min(2),
  headline: z.string().min(2),
  about: z.string().default(""),
  skills: z.array(z.string()).default([]),
  featuredProjects: z.array(z.string()).default([]),
  githubUrl: z.string().default(""),
  linkedinUrl: z.string().default(""),
});

portfolioRouter.get("/", (req: Request, res: Response) => {
  const userId = (req.headers["x-user-id"] as string) || "demo-student";
  res.json({ success: true, portfolio: getPortfolioByUser(userId) });
});

portfolioRouter.put("/", (req: Request, res: Response, next: NextFunction) => {
  const parsed = portfolioSchema.safeParse(req.body);
  if (!parsed.success) {
    return next(new ApiError(400, parsed.error.issues[0]?.message || "Invalid portfolio data"));
  }
  const userId = (req.headers["x-user-id"] as string) || "demo-student";
  res.json({ success: true, portfolio: savePortfolio(userId, parsed.data) });
});

portfolioRouter.get("/public/:username", (req: Request, res: Response, next: NextFunction) => {
  const portfolio = getPublicPortfolio(req.params.username);
  if (!portfolio) return next(new ApiError(404, "Public portfolio not found"));
  res.json({ success: true, portfolio });
});
