import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("User Profile Update API", () => {
  const app = createApp();

  it("updates authenticated user bio, skills, and githubUrl", async () => {
    const email = `prof_${Date.now()}@skillsphere.ai`;
    const reg = await request(app).post("/api/auth/register").send({
      name: "Profile Tester",
      email,
      password: "Password123",
      role: "student",
    });
    const token = reg.body.accessToken as string;

    const patch = await request(app)
      .patch("/api/users/profile")
      .set("Authorization", `Bearer ${token}`)
      .send({
        bio: "Full-Stack MERN & AI learner",
        skills: ["TypeScript", "React", "FastAPI"],
        githubUrl: "https://github.com/Ramyasree1725",
      });
    expect(patch.status).toBe(200);
    expect(patch.body.profile.bio).toBe("Full-Stack MERN & AI learner");
    expect(patch.body.profile.skills).toContain("FastAPI");
  });
});
