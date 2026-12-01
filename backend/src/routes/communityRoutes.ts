import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import { ApiError } from "../middleware/errorHandler.js";
import {
  addComment,
  createModerationReport,
  createPost,
  listPosts,
  upvotePost,
} from "../services/communityService.js";

export const communityRouter = Router();

const createPostSchema = z.object({
  title: z.string().min(3),
  body: z.string().min(5),
  category: z.enum(["Q&A", "Study Group", "Project Showcase"]).default("Q&A"),
});

const commentSchema = z.object({
  body: z.string().min(2),
});

const reportSchema = z.object({
  targetType: z.enum(["post", "comment", "course", "job"]),
  targetId: z.string().min(1),
  reason: z.string().min(3),
});

communityRouter.get("/posts", (_req: Request, res: Response) => {
  res.json({ success: true, posts: listPosts() });
});

communityRouter.post("/posts", (req: Request, res: Response, next: NextFunction) => {
  const parsed = createPostSchema.safeParse(req.body);
  if (!parsed.success) {
    return next(new ApiError(400, parsed.error.issues[0]?.message || "Invalid post payload"));
  }
  const userId = (req.headers["x-user-id"] as string) || "demo-student";
  const authorName = (req.headers["x-user-name"] as string) || "SkillSphere Student";
  const post = createPost(userId, authorName, parsed.data);
  res.status(201).json({ success: true, post });
});

communityRouter.post("/posts/:postId/upvote", (req: Request, res: Response, next: NextFunction) => {
  const post = upvotePost(req.params.postId);
  if (!post) return next(new ApiError(404, "Post not found"));
  res.json({ success: true, post });
});

communityRouter.post("/posts/:postId/comments", (req: Request, res: Response, next: NextFunction) => {
  const parsed = commentSchema.safeParse(req.body);
  if (!parsed.success) return next(new ApiError(400, "Comment cannot be empty"));
  const authorName = (req.headers["x-user-name"] as string) || "SkillSphere Student";
  const post = addComment(req.params.postId, authorName, parsed.data.body);
  if (!post) return next(new ApiError(404, "Post not found"));
  res.status(201).json({ success: true, post });
});

communityRouter.post("/report", (req: Request, res: Response, next: NextFunction) => {
  const parsed = reportSchema.safeParse(req.body);
  if (!parsed.success) return next(new ApiError(400, "Invalid report payload"));
  const reporterId = (req.headers["x-user-id"] as string) || "demo-student";
  const report = createModerationReport(reporterId, parsed.data);
  res.status(201).json({ success: true, report });
});
