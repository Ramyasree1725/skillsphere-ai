import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import { ApiError } from "../middleware/errorHandler.js";
import {
  getLeaderboard,
  getQuestionsByFilter,
  gradeSubmission,
} from "../services/assessmentService.js";

export const quizRouter = Router();

const quizSubmitSchema = z.object({
  topic: z.string().default("General"),
  answers: z.record(z.string(), z.number().int().min(0)),
});

quizRouter.get("/", (req: Request, res: Response) => {
  const topic = typeof req.query.topic === "string" ? req.query.topic : undefined;
  res.json({ success: true, questions: getQuestionsByFilter(topic) });
});

quizRouter.post("/submit", (req: Request, res: Response, next: NextFunction) => {
  const parsed = quizSubmitSchema.safeParse(req.body);
  if (!parsed.success) {
    return next(new ApiError(400, parsed.error.issues[0]?.message || "Invalid quiz submission"));
  }
  const userId = (req.headers["x-user-id"] as string) || "demo-student";
  const result = gradeSubmission(userId, parsed.data.topic, parsed.data.answers);
  res.json({ success: true, result });
});

quizRouter.get("/leaderboard", (_req: Request, res: Response) => {
  res.json({ success: true, leaderboard: getLeaderboard() });
});
