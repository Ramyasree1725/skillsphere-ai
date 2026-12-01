import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import { ApiError } from "../middleware/errorHandler.js";
import {
  applyToOpportunity,
  createJob,
  listApplicationsForUser,
  listJobs,
  toggleSaveJob,
} from "../services/opportunityService.js";

export const jobRouter = Router();

const createJobSchema = z.object({
  title: z.string().min(3),
  company: z.string().min(2),
  location: z.string().default("Remote"),
  category: z.string().default("Full-Stack"),
  skillsRequired: z.array(z.string()).default([]),
  salaryRange: z.string().default("Competitive"),
  description: z.string().min(5),
});

const applySchema = z.object({
  coverNote: z.string().default(""),
});

jobRouter.get("/", (req: Request, res: Response) => {
  const q = typeof req.query.q === "string" ? req.query.q : undefined;
  const category = typeof req.query.category === "string" ? req.query.category : undefined;
  res.json({ success: true, jobs: listJobs(q, category) });
});

jobRouter.post("/", (req: Request, res: Response, next: NextFunction) => {
  const parsed = createJobSchema.safeParse(req.body);
  if (!parsed.success) {
    return next(new ApiError(400, parsed.error.issues[0]?.message || "Invalid job payload"));
  }
  const recruiterId = (req.headers["x-user-id"] as string) || "rec-1";
  const job = createJob(recruiterId, parsed.data);
  res.status(201).json({ success: true, job });
});

jobRouter.post("/:jobId/save", (req: Request, res: Response) => {
  const userId = (req.headers["x-user-id"] as string) || "demo-student";
  const savedJobIds = toggleSaveJob(userId, req.params.jobId);
  res.json({ success: true, savedJobIds });
});

jobRouter.post("/:jobId/apply", (req: Request, res: Response, next: NextFunction) => {
  const parsed = applySchema.safeParse(req.body);
  if (!parsed.success) {
    return next(new ApiError(400, "Invalid application payload"));
  }
  const userId = (req.headers["x-user-id"] as string) || "demo-student";
  const result = applyToOpportunity(userId, "job", req.params.jobId, parsed.data.coverNote);
  if ("duplicate" in result) {
    return next(new ApiError(409, "You already applied to this job"));
  }
  res.status(201).json({ success: true, application: result });
});

jobRouter.get("/applications/me", (req: Request, res: Response) => {
  const userId = (req.headers["x-user-id"] as string) || "demo-student";
  res.json({ success: true, applications: listApplicationsForUser(userId) });
});
