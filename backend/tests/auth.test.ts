import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Phase 2 Authentication & RBAC", () => {
  const app = createApp();
  const uniqueEmail = `student_${Date.now()}@skillsphere.ai`;

  it("registers, logs in, reads profile, and fetches role dashboard", async () => {
    const reg = await request(app).post("/api/auth/register").send({
      name: "Ramya Sri",
      email: uniqueEmail,
      password: "Password123",
      role: "student",
    });
    expect(reg.status).toBe(201);
    expect(reg.body.success).toBe(true);
    expect(reg.body.accessToken).toBeTruthy();

    const login = await request(app).post("/api/auth/login").send({
      email: uniqueEmail,
      password: "Password123",
    });
    expect(login.status).toBe(200);
    const token = login.body.accessToken as string;

    const unauthProfile = await request(app).get("/api/users/profile");
    expect(unauthProfile.status).toBe(401);

    const profile = await request(app)
      .get("/api/users/profile")
      .set("Authorization", `Bearer ${token}`);
    expect(profile.status).toBe(200);
    expect(profile.body.profile.email).toBe(uniqueEmail);

    const dash = await request(app)
      .get("/api/dashboard/overview")
      .set("Authorization", `Bearer ${token}`);
    expect(dash.status).toBe(200);
    expect(dash.body.role).toBe("student");
  });
});
