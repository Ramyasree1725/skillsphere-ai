import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import { ApiError } from "../middleware/errorHandler.js";
import { getQuestionsByFilter, gradeSubmission } from "../services/assessmentService.js";

export const assessmentRouter = Router();

const submitSchema = z.object({
  topic: z.string().default("General"),
  answers: z.record(z.string(), z.number().int().min(0)),
});

assessmentRouter.get("/", (req: Request, res: Response) => {
  const topic = typeof req.query.topic === "string" ? req.query.topic : undefined;
  const difficulty = typeof req.query.difficulty === "string" ? req.query.difficulty : undefined;
  res.json({ success: true, questions: getQuestionsByFilter(topic, difficulty) });
});

assessmentRouter.post("/submit", (req: Request, res: Response, next: NextFunction) => {
  const parsed = submitSchema.safeParse(req.body);
  if (!parsed.success) {
    return next(new ApiError(400, parsed.error.issues[0]?.message || "Invalid submission"));
  }
  const userId = (req.headers["x-user-id"] as string) || "demo-student";
  const result = gradeSubmission(userId, parsed.data.topic, parsed.data.answers);
  res.json({ success: true, result });
});
