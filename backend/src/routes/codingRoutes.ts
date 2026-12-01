import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import { ApiError } from "../middleware/errorHandler.js";
import {
  listCodingProblems,
  listUserSubmissions,
  submitCodeToSandbox,
} from "../services/codingService.js";

export const codingRouter = Router();

const submitCodeSchema = z.object({
  problemId: z.string().min(1),
  language: z.enum(["javascript", "python", "java", "c"]),
  code: z.string().min(1),
});

codingRouter.get("/problems", (req: Request, res: Response) => {
  const difficulty = typeof req.query.difficulty === "string" ? req.query.difficulty : undefined;
  res.json({ success: true, problems: listCodingProblems(difficulty) });
});

codingRouter.post("/submit", (req: Request, res: Response, next: NextFunction) => {
  const parsed = submitCodeSchema.safeParse(req.body);
  if (!parsed.success) {
    return next(new ApiError(400, parsed.error.issues[0]?.message || "Invalid code submission"));
  }
  const userId = (req.headers["x-user-id"] as string) || "demo-student";
  const submission = submitCodeToSandbox(
    userId,
    parsed.data.problemId,
    parsed.data.language,
    parsed.data.code
  );
  if (!submission) return next(new ApiError(404, "Coding problem not found"));
  res.status(201).json({ success: true, submission });
});

codingRouter.get("/submissions", (req: Request, res: Response) => {
  const userId = (req.headers["x-user-id"] as string) || "demo-student";
  res.json({ success: true, submissions: listUserSubmissions(userId) });
});
