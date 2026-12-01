import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Interview Question Bank Categories", () => {
  const app = createApp();

  it("includes Technical, HR, and Coding categories", async () => {
    const res = await request(app).get("/api/interviews");
    expect(res.status).toBe(200);
    const categories = res.body.questions.map((q: { category: string }) => q.category);
    expect(categories).toContain("Technical");
    expect(categories).toContain("HR");
    expect(categories).toContain("Coding");
  });
});
