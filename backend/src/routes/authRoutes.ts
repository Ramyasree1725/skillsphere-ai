import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import { authenticate, AuthenticatedRequest } from "../middleware/auth.js";
import { ApiError } from "../middleware/errorHandler.js";
import {
  getUserProfile,
  loginUser,
  refreshAccessToken,
  registerUser,
} from "../services/authService.js";

export const authRouter = Router();

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["student", "trainer", "recruiter"]).default("student"),
});

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

const refreshSchema = z.object({
  refreshToken: z.string().min(1, "Refresh token is required"),
});

authRouter.post("/register", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(400, parsed.error.issues[0]?.message || "Invalid registration input");
    }
    const result = await registerUser(parsed.data);
    res.status(201).json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
});

authRouter.post("/login", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(400, parsed.error.issues[0]?.message || "Invalid login input");
    }
    const result = await loginUser(parsed.data);
    res.json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
});

authRouter.post("/refresh", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = refreshSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(400, parsed.error.issues[0]?.message || "Invalid refresh input");
    }
    const result = await refreshAccessToken(parsed.data.refreshToken);
    res.json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
});

authRouter.get("/me", authenticate, async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) throw new ApiError(401, "Authentication required");
    const user = await getUserProfile(req.user.id, req.user.email);
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
});
