import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import { signAccessToken } from "../src/utils/jwt.js";

describe("Role Dashboard Overview API", () => {
  const app = createApp();

  it("rejects unauthenticated requests with 401", async () => {
    const res = await request(app).get("/api/dashboard/overview");
    expect(res.status).toBe(401);
  });

  it("returns trainer metrics for trainer JWT", async () => {
    const token = signAccessToken({ id: "t1", email: "t@skillsphere.ai", role: "trainer" });
    const res = await request(app)
      .get("/api/dashboard/overview")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.role).toBe("trainer");
    expect(res.body.metrics.publishedCourses).toBeGreaterThan(0);
  });

  it("returns admin metrics for admin JWT", async () => {
    const token = signAccessToken({ id: "a1", email: "a@skillsphere.ai", role: "admin" });
    const res = await request(app)
      .get("/api/dashboard/overview")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.role).toBe("admin");
    expect(res.body.metrics.verifiedCertificates).toBeGreaterThan(0);
  });
});
