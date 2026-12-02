import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Registration Validation & Duplicate Guard", () => {
  const app = createApp();

  it("rejects passwords shorter than 6 characters with 400", async () => {
    const res = await request(app).post("/api/auth/register").send({
      name: "Short Pass",
      email: `short_${Date.now()}@skillsphere.ai`,
      password: "123",
      role: "student",
    });
    expect(res.status).toBe(400);
  });

  it("rejects duplicate email registration with 409", async () => {
    const email = `dup_${Date.now()}@skillsphere.ai`;
    const first = await request(app).post("/api/auth/register").send({
      name: "First User",
      email,
      password: "Password123",
      role: "student",
    });
    expect(first.status).toBe(201);

    const second = await request(app).post("/api/auth/register").send({
      name: "Second User",
      email,
      password: "Password123",
      role: "student",
    });
    expect(second.status).toBe(409);
  });
});
