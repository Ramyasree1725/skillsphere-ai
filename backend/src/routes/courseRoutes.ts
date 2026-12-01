import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import { ApiError } from "../middleware/errorHandler.js";
import {
  enrollInCourse,
  listCourses,
  toggleLessonCompletion,
  updateCoursePreferences,
} from "../services/learningService.js";

export const courseRouter = Router();

const prefsSchema = z.object({
  bookmarked: z.boolean().optional(),
  notes: z.string().max(2000).optional(),
  rating: z.number().int().min(1).max(5).optional(),
  review: z.string().max(500).optional(),
});

function resolveUserId(req: Request): string {
  return (req.headers["x-user-id"] as string) || "demo-student";
}

courseRouter.get("/", (req: Request, res: Response) => {
  const category = typeof req.query.category === "string" ? req.query.category : undefined;
  const courses = listCourses(resolveUserId(req), category);
  res.json({ success: true, courses });
});

courseRouter.post("/:courseId/enroll", (req: Request, res: Response, next: NextFunction) => {
  const enrollment = enrollInCourse(resolveUserId(req), req.params.courseId);
  if (!enrollment) return next(new ApiError(404, "Course not found"));
  res.status(201).json({ success: true, enrollment });
});

courseRouter.post(
  "/:courseId/lessons/:lessonId/toggle",
  (req: Request, res: Response, next: NextFunction) => {
    const enrollment = toggleLessonCompletion(
      resolveUserId(req),
      req.params.courseId,
      req.params.lessonId
    );
    if (!enrollment) return next(new ApiError(404, "Course or lesson not found"));
    res.json({ success: true, enrollment });
  }
);

courseRouter.patch("/:courseId/preferences", (req: Request, res: Response, next: NextFunction) => {
  const parsed = prefsSchema.safeParse(req.body);
  if (!parsed.success) {
    return next(new ApiError(400, parsed.error.issues[0]?.message || "Invalid course preferences"));
  }
  const enrollment = updateCoursePreferences(
    resolveUserId(req),
    req.params.courseId,
    parsed.data
  );
  if (!enrollment) return next(new ApiError(404, "Course not found"));
  res.json({ success: true, enrollment });
});
