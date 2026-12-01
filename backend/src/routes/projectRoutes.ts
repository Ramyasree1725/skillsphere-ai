import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import { ApiError } from "../middleware/errorHandler.js";
import {
  listProjects,
  listUserProjectSubmissions,
  reviewProjectSubmission,
  upsertProjectSubmission,
} from "../services/projectService.js";

export const projectRouter = Router();

const updateProjectSchema = z.object({
  githubRepoUrl: z.string().optional(),
  completedChecklistItems: z.array(z.string()).optional(),
  submit: z.boolean().optional(),
});

const reviewSchema = z.object({
  studentId: z.string().min(1),
  mentorFeedback: z.string().min(2),
  approved: z.boolean().default(true),
});

projectRouter.get("/", (_req: Request, res: Response) => {
  res.json({ success: true, projects: listProjects() });
});

projectRouter.get("/submissions", (req: Request, res: Response) => {
  const userId = (req.headers["x-user-id"] as string) || "demo-student";
  res.json({ success: true, submissions: listUserProjectSubmissions(userId) });
});

projectRouter.post("/:projectId/submit", (req: Request, res: Response, next: NextFunction) => {
  const parsed = updateProjectSchema.safeParse(req.body);
  if (!parsed.success) {
    return next(new ApiError(400, parsed.error.issues[0]?.message || "Invalid project update"));
  }
  const userId = (req.headers["x-user-id"] as string) || "demo-student";
  const submission = upsertProjectSubmission(userId, req.params.projectId, parsed.data);
  if (!submission) return next(new ApiError(404, "Project not found"));
  res.json({ success: true, submission });
});

projectRouter.post("/:projectId/review", (req: Request, res: Response, next: NextFunction) => {
  const parsed = reviewSchema.safeParse(req.body);
  if (!parsed.success) {
    return next(new ApiError(400, parsed.error.issues[0]?.message || "Invalid review payload"));
  }
  const reviewed = reviewProjectSubmission(
    parsed.data.studentId,
    req.params.projectId,
    parsed.data.mentorFeedback,
    parsed.data.approved
  );
  if (!reviewed) return next(new ApiError(404, "Project submission not found"));
  res.json({ success: true, submission: reviewed });
});
