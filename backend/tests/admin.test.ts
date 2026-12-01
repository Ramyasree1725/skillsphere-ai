import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Admin & Analytics API", () => {
  const app = createApp();

  it("returns analytics overview and admin audit logs", async () => {
    const analytics = await request(app).get("/api/analytics");
    expect(analytics.status).toBe(200);
    expect(analytics.body.analytics.streakDays).toBeGreaterThan(0);

    const audit = await request(app).get("/api/admin/audit-logs");
    expect(audit.status).toBe(200);
    expect(audit.body.logs.length).toBeGreaterThan(0);
  });
});
