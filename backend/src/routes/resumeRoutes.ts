import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import { ApiError } from "../middleware/errorHandler.js";
import { getResume, saveResume } from "../services/resumeService.js";

export const resumeRouter = Router();

const resumeSchema = z.object({
  template: z.enum(["modern-dark", "minimal-ats", "developer-grid"]).default("minimal-ats"),
  fullName: z.string().min(2),
  email: z.string().email(),
  education: z.string().default(""),
  skills: z.array(z.string()).default([]),
  projects: z.array(z.string()).default([]),
  certifications: z.array(z.string()).default([]),
  experience: z.string().default(""),
});

resumeRouter.get("/", (req: Request, res: Response) => {
  const userId = (req.headers["x-user-id"] as string) || "demo-student";
  res.json({ success: true, resume: getResume(userId) });
});

resumeRouter.put("/", (req: Request, res: Response, next: NextFunction) => {
  const parsed = resumeSchema.safeParse(req.body);
  if (!parsed.success) {
    return next(new ApiError(400, parsed.error.issues[0]?.message || "Invalid resume data"));
  }
  const userId = (req.headers["x-user-id"] as string) || "demo-student";
  const resume = saveResume(userId, parsed.data);
  res.json({ success: true, resume });
});
