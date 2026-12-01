import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Project Catalog API", () => {
  const app = createApp();

  it("returns Beginner, Intermediate, and Advanced project templates", async () => {
    const res = await request(app).get("/api/projects");
    expect(res.status).toBe(200);
    const levels = res.body.projects.map((p: { difficulty: string }) => p.difficulty);
    expect(levels).toContain("Beginner");
    expect(levels).toContain("Intermediate");
    expect(levels).toContain("Advanced");
  });
});
