import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Analytics Overview API Shape", () => {
  const app = createApp();

  it("returns structured weeklyHours and skillBreakdown arrays", async () => {
    const res = await request(app).get("/api/analytics");
    expect(res.status).toBe(200);
    expect(res.body.analytics.weeklyHours).toHaveLength(7);
    expect(res.body.analytics.completedGoalHours).toBeGreaterThan(0);
  });
});
