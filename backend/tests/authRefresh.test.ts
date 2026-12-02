import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Auth Refresh Token API", () => {
  const app = createApp();

  it("issues a new accessToken for a valid refreshToken", async () => {
    const email = `ref_${Date.now()}@skillsphere.ai`;
    const reg = await request(app).post("/api/auth/register").send({
      name: "Refresh Tester",
      email,
      password: "Password123",
      role: "student",
    });

    const refreshRes = await request(app)
      .post("/api/auth/refresh")
      .send({ refreshToken: reg.body.refreshToken });
    expect(refreshRes.status).toBe(200);
    expect(refreshRes.body.accessToken).toBeTruthy();
  });

  it("returns 401 for an invalid refreshToken", async () => {
    const res = await request(app)
      .post("/api/auth/refresh")
      .send({ refreshToken: "bad.refresh.token" });
    expect(res.status).toBe(401);
  });
});
