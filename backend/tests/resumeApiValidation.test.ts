import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Resume CRUD Validation API", () => {
  const app = createApp();

  it("rejects invalid email on PUT /api/resumes with 400", async () => {
    const res = await request(app).put("/api/resumes").send({
      fullName: "Ramya",
      email: "not-an-email",
    });
    expect(res.status).toBe(400);
  });

  it("returns starter resume on GET /api/resumes", async () => {
    const res = await request(app).get("/api/resumes");
    expect(res.status).toBe(200);
    expect(res.body.resume.completenessScore).toBeGreaterThan(0);
  });
});
