import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Job Category Filter", () => {
  const app = createApp();

  it("filters jobs by category", async () => {
    const res = await request(app).get("/api/jobs?category=Full-Stack");
    expect(res.status).toBe(200);
    expect(res.body.jobs.every((j: { category: string }) => j.category === "Full-Stack")).toBe(true);
  });
});
