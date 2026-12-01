import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("AI Resume Bullet Enhancer API", () => {
  const app = createApp();

  it("rejects short raw descriptions with 400", async () => {
    const res = await request(app).post("/api/ai/resume-enhance").send({
      title: "App",
      rawDescription: "hi",
    });
    expect(res.status).toBe(400);
  });

  it("returns ATS resume bullets for valid project descriptions", async () => {
    const res = await request(app).post("/api/ai/resume-enhance").send({
      title: "SkillSphere AI",
      rawDescription: "Built a full-stack learning and career portal with React and Express.",
    });
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data.bullets)).toBe(true);
    expect(res.body.data.bullets.length).toBeGreaterThanOrEqual(2);
  });
});
