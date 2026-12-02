import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Course Catalog Filtering", () => {
  const app = createApp();

  it("filters courses by category query param", async () => {
    const res = await request(app).get("/api/courses?category=Algorithms");
    expect(res.status).toBe(200);
    expect(res.body.courses.length).toBeGreaterThanOrEqual(1);
    expect(
      res.body.courses.every((c: { category: string }) => c.category === "Algorithms")
    ).toBe(true);
  });
});
