import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Resume & Portfolio API", () => {
  const app = createApp();

  it("saves resume and computes completeness score", async () => {
    const res = await request(app).put("/api/resumes").send({
      template: "modern-dark",
      fullName: "Ramya Sri",
      email: "ramya@skillsphere.ai",
      education: "B.Tech CSE",
      skills: ["React", "TypeScript", "Node.js"],
      projects: ["SkillSphere AI"],
      certifications: ["MERN Mastery"],
      experience: "Intern",
    });
    expect(res.status).toBe(200);
    expect(res.body.resume.completenessScore).toBe(100);
  });

  it("saves and exposes public portfolio by username", async () => {
    const slug = `ramya-${Date.now()}`;
    await request(app).put("/api/portfolios").send({
      username: slug,
      headline: "Full-Stack AI Engineer",
      about: "MERN & FastAPI developer",
      skills: ["React", "FastAPI"],
      featuredProjects: ["SkillSphere AI"],
    });
    const pub = await request(app).get(`/api/portfolios/public/${slug}`);
    expect(pub.status).toBe(200);
    expect(pub.body.portfolio.username).toBe(slug);
  });
});
