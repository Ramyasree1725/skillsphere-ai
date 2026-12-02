import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Job Search, Creation & Bookmarking", () => {
  const app = createApp();

  it("filters jobs by skill keyword", async () => {
    const res = await request(app).get("/api/jobs?q=FastAPI");
    expect(res.status).toBe(200);
    expect(res.body.jobs.length).toBeGreaterThanOrEqual(1);
  });

  it("creates a job and toggles saved state", async () => {
    const created = await request(app).post("/api/jobs").send({
      title: "Full-Stack TypeScript Engineer",
      company: "SkillSphere Labs",
      location: "Remote",
      category: "Full-Stack",
      skillsRequired: ["TypeScript", "React"],
      salaryRange: "8 - 12 LPA",
      description: "Build modern full-stack developer tooling.",
    });
    expect(created.status).toBe(201);

    const jobId = created.body.job.id as string;
    const saved = await request(app).post(`/api/jobs/${jobId}/save`);
    expect(saved.status).toBe(200);
    expect(saved.body.savedJobIds).toContain(jobId);
  });
});
