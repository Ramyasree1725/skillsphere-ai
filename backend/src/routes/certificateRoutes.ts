import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import { ApiError } from "../middleware/errorHandler.js";
import {
  issueCertificate,
  listUserCertificates,
  verifyCertificate,
} from "../services/certificateService.js";

export const certificateRouter = Router();

const issueSchema = z.object({
  recipientName: z.string().min(2),
  courseTitle: z.string().min(3),
});

certificateRouter.get("/", (req: Request, res: Response) => {
  const userId = (req.headers["x-user-id"] as string) || "demo-student";
  res.json({ success: true, certificates: listUserCertificates(userId) });
});

certificateRouter.post("/issue", (req: Request, res: Response, next: NextFunction) => {
  const parsed = issueSchema.safeParse(req.body);
  if (!parsed.success) {
    return next(new ApiError(400, parsed.error.issues[0]?.message || "Invalid certificate request"));
  }
  const userId = (req.headers["x-user-id"] as string) || "demo-student";
  const certificate = issueCertificate(
    userId,
    parsed.data.recipientName,
    parsed.data.courseTitle
  );
  res.status(201).json({ success: true, certificate });
});

certificateRouter.get("/verify/:certificateId", (req: Request, res: Response, next: NextFunction) => {
  const cert = verifyCertificate(req.params.certificateId);
  if (!cert) return next(new ApiError(404, "Certificate ID not found"));
  res.json({ success: true, certificate: cert });
});
