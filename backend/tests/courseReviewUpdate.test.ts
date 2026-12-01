import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Course Rating & Review API", () => {
  const app = createApp();

  it("stores valid rating and review on enrollment", async () => {
    const res = await request(app)
      .patch("/api/courses/course-dsa-interview/preferences")
      .set({ "x-user-id": `rev_${Date.now()}` })
      .send({ rating: 5, review: "Crystal clear DSA patterns!" });
    expect(res.status).toBe(200);
    expect(res.body.enrollment.rating).toBe(5);
    expect(res.body.enrollment.review).toBe("Crystal clear DSA patterns!");
  });
});
