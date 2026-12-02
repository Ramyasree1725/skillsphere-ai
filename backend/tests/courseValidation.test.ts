import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Courses Validation & Error Handling", () => {
  const app = createApp();

  it("returns 404 when enrolling in an unknown course", async () => {
    const res = await request(app).post("/api/courses/non-existent-course/enroll");
    expect(res.status).toBe(404);
  });

  it("rejects out-of-range course ratings with 400", async () => {
    const res = await request(app)
      .patch("/api/courses/course-mern-ts/preferences")
      .send({ rating: 9 });
    expect(res.status).toBe(400);
  });
});
