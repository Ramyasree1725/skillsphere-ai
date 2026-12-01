import { NextFunction, Request, Response, Router } from "express";
import { ApiError } from "../middleware/errorHandler.js";
import { listNotifications, markNotificationRead } from "../services/communityService.js";

export const notificationRouter = Router();

notificationRouter.get("/", (req: Request, res: Response) => {
  const userId = (req.headers["x-user-id"] as string) || "demo-student";
  res.json({ success: true, notifications: listNotifications(userId) });
});

notificationRouter.patch("/:id/read", (req: Request, res: Response, next: NextFunction) => {
  const updated = markNotificationRead(req.params.id);
  if (!updated) return next(new ApiError(404, "Notification not found"));
  res.json({ success: true, notification: updated });
});
