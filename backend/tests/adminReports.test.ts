import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Admin Content Moderation & Audit Trail", () => {
  const app = createApp();

  it("resolves a moderation report and logs an audit entry", async () => {
    const created = await request(app).post("/api/community/report").send({
      targetType: "comment",
      targetId: "c-99",
      reason: "Test moderation flow",
    });
    const reportId = created.body.report.id as string;

    const resolved = await request(app)
      .patch(`/api/admin/reports/${reportId}`)
      .send({ status: "Resolved" });
    expect(resolved.status).toBe(200);
    expect(resolved.body.report.status).toBe("Resolved");

    const logs = await request(app).get("/api/admin/audit-logs");
    expect(logs.status).toBe(200);
    expect(logs.body.logs.some((l: { target: string }) => l.target === reportId)).toBe(true);
  });
});
