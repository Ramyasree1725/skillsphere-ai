import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("SkillSphere AI Backend Foundation", () => {
  const app = createApp();

  it("returns ok on GET /api/health", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
    expect(res.body.modulesRegistered).toBe(20);
  });

  it("lists registered module routes on GET /api/modules", async () => {
    const res = await request(app).get("/api/modules");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.routes)).toBe(true);
    expect(res.body.routes.length).toBeGreaterThanOrEqual(20);
  });
});
