import { NextFunction, Response } from "express";
import { describe, expect, it, vi } from "vitest";
import { AuthenticatedRequest, authorizeRoles } from "../src/middleware/auth.js";

describe("RBAC authorizeRoles middleware", () => {
  it("calls next with ApiError 401 when user is missing", () => {
    const req = {} as AuthenticatedRequest;
    const res = {} as Response;
    const next = vi.fn() as unknown as NextFunction;

    authorizeRoles("admin")(req, res, next);
    const err = (next as unknown as ReturnType<typeof vi.fn>).mock.calls[0][0];
    expect(err.statusCode).toBe(401);
  });

  it("calls next with ApiError 403 when role is not allowed", () => {
    const req = {
      user: { id: "u1", email: "s@skillsphere.ai", role: "student" },
    } as AuthenticatedRequest;
    const res = {} as Response;
    const next = vi.fn() as unknown as NextFunction;

    authorizeRoles("admin", "trainer")(req, res, next);
    const err = (next as unknown as ReturnType<typeof vi.fn>).mock.calls[0][0];
    expect(err.statusCode).toBe(403);
  });

  it("allows request when user role matches", () => {
    const req = {
      user: { id: "u2", email: "t@skillsphere.ai", role: "trainer" },
    } as AuthenticatedRequest;
    const res = {} as Response;
    const next = vi.fn() as unknown as NextFunction;

    authorizeRoles("trainer", "admin")(req, res, next);
    expect(next).toHaveBeenCalledWith();
  });
});
