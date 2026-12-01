import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Portfolio Slug & Public Access", () => {
  const app = createApp();

  it("normalizes uppercase and spaces in portfolio username", async () => {
    const res = await request(app).put("/api/portfolios").send({
      username: "Ramya Sri Dev",
      headline: "MERN & AI Engineer",
      about: "Portfolio test",
      skills: ["React", "TypeScript"],
      featuredProjects: ["SkillSphere AI"],
    });
    expect(res.status).toBe(200);
    expect(res.body.portfolio.username).toBe("ramya-sri-dev");
  });

  it("returns 404 for unknown public portfolio slug", async () => {
    const res = await request(app).get("/api/portfolios/public/no-such-user-999");
    expect(res.status).toBe(404);
  });
});
