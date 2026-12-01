import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Roadmap Templates Endpoint", () => {
  const app = createApp();

  it("lists MERN, AI/ML, and Java roadmaps", async () => {
    const res = await request(app).get("/api/roadmaps");
    expect(res.status).toBe(200);
    const slugs = res.body.roadmaps.map((r: { slug: string }) => r.slug);
    expect(slugs).toContain("mern-stack");
    expect(slugs).toContain("ai-ml");
    expect(slugs).toContain("java-fullstack");
  });
});
