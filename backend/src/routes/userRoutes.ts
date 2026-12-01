import { NextFunction, Response, Router } from "express";
import { z } from "zod";
import { authenticate, AuthenticatedRequest } from "../middleware/auth.js";
import { ApiError } from "../middleware/errorHandler.js";
import { getUserProfile, updateUserProfile } from "../services/authService.js";

export const userRouter = Router();

const updateProfileSchema = z.object({
  name: z.string().min(2).optional(),
  bio: z.string().max(500).optional(),
  skills: z.array(z.string()).optional(),
  githubUrl: z.string().optional(),
  linkedinUrl: z.string().optional(),
  avatarUrl: z.string().optional(),
});

userRouter.get("/profile", authenticate, async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) throw new ApiError(401, "Authentication required");
    const profile = await getUserProfile(req.user.id, req.user.email);
    res.json({ success: true, profile });
  } catch (err) {
    next(err);
  }
});

userRouter.patch("/profile", authenticate, async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) throw new ApiError(401, "Authentication required");
    const parsed = updateProfileSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(400, parsed.error.issues[0]?.message || "Invalid profile update");
    }
    const profile = await updateUserProfile(req.user.id, req.user.email, parsed.data);
    res.json({ success: true, profile });
  } catch (err) {
    next(err);
  }
});
