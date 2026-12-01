import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Express AI Career Guide Proxy", () => {
  const app = createApp();

  it("rejects too-short targetRole with 400", async () => {
    const res = await request(app).post("/api/ai/career-guide").send({
      targetRole: "A",
      currentSkills: ["React"],
    });
    expect(res.status).toBe(400);
  });

  it("returns skill gap analysis for valid requests", async () => {
    const res = await request(app).post("/api/ai/career-guide").send({
      targetRole: "MERN Stack Developer",
      currentSkills: ["React", "TypeScript"],
    });
    expect(res.status).toBe(200);
    expect(res.body.data.readiness_percent).toBeGreaterThan(0);
  });
});
