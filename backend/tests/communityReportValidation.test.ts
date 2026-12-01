import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Community Report Validation", () => {
  const app = createApp();

  it("rejects unsupported targetType with 400", async () => {
    const res = await request(app).post("/api/community/report").send({
      targetType: "unknown",
      targetId: "1",
      reason: "Spam",
    });
    expect(res.status).toBe(400);
  });
});
