import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import { listAuditEvents, recordAuditEvent } from "../middleware/auditLogger.js";
import { ApiError } from "../middleware/errorHandler.js";
import {
  listModerationReports,
  resolveModerationReport,
} from "../services/communityService.js";

export const adminRouter = Router();

const resolveSchema = z.object({
  status: z.enum(["Resolved", "Dismissed"]),
});

adminRouter.get("/overview", (_req: Request, res: Response) => {
  res.json({
    success: true,
    stats: {
      totalUsers: 1280,
      activeTrainers: 38,
      publishedCourses: 42,
      activeJobs: 24,
      openReports: listModerationReports().filter((r) => r.status === "Open").length,
    },
  });
});

adminRouter.get("/reports", (_req: Request, res: Response) => {
  res.json({ success: true, reports: listModerationReports() });
});

adminRouter.patch("/reports/:reportId", (req: Request, res: Response, next: NextFunction) => {
  const parsed = resolveSchema.safeParse(req.body);
  if (!parsed.success) return next(new ApiError(400, "Invalid report status"));
  const updated = resolveModerationReport(req.params.reportId, parsed.data.status);
  if (!updated) return next(new ApiError(404, "Report not found"));
  recordAuditEvent({
    actorId: (req.headers["x-user-id"] as string) || "admin-1",
    actorRole: "admin",
    action: `REPORT_${parsed.data.status.toUpperCase()}`,
    target: req.params.reportId,
    details: `Updated moderation report status to ${parsed.data.status}`,
  });
  res.json({ success: true, report: updated });
});

adminRouter.get("/audit-logs", (_req: Request, res: Response) => {
  res.json({ success: true, logs: listAuditEvents() });
});
