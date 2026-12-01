import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import { ApiError } from "../middleware/errorHandler.js";
import {
  applyToOpportunity,
  createInternship,
  listInternships,
} from "../services/opportunityService.js";

export const internshipRouter = Router();

const createInternshipSchema = z.object({
  title: z.string().min(3),
  organization: z.string().min(2),
  mode: z.enum(["Remote", "Onsite", "Hybrid"]).default("Remote"),
  durationWeeks: z.coerce.number().int().min(4).max(52).default(12),
  skillsRequired: z.array(z.string()).default([]),
  stipend: z.string().default("Paid"),
});

internshipRouter.get("/", (req: Request, res: Response) => {
  const mode = typeof req.query.mode === "string" ? req.query.mode : undefined;
  res.json({ success: true, internships: listInternships(mode) });
});

internshipRouter.post("/", (req: Request, res: Response, next: NextFunction) => {
  const parsed = createInternshipSchema.safeParse(req.body);
  if (!parsed.success) {
    return next(new ApiError(400, parsed.error.issues[0]?.message || "Invalid internship payload"));
  }
  const recruiterId = (req.headers["x-user-id"] as string) || "rec-1";
  const internship = createInternship(recruiterId, parsed.data);
  res.status(201).json({ success: true, internship });
});

internshipRouter.post("/:internshipId/apply", (req: Request, res: Response, next: NextFunction) => {
  const userId = (req.headers["x-user-id"] as string) || "demo-student";
  const coverNote = typeof req.body?.coverNote === "string" ? req.body.coverNote : "";
  const result = applyToOpportunity(userId, "internship", req.params.internshipId, coverNote);
  if ("duplicate" in result) {
    return next(new ApiError(409, "You already applied to this internship"));
  }
  res.status(201).json({ success: true, application: result });
});
