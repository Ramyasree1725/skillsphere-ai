import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Course Lesson Toggle API", () => {
  const app = createApp();

  it("toggles a lesson complete and incomplete", async () => {
    const headers = { "x-user-id": `ltog_${Date.now()}` };
    const first = await request(app)
      .post("/api/courses/course-python-ai/lessons/p1/toggle")
      .set(headers);
    expect(first.status).toBe(200);
    expect(first.body.enrollment.completedLessonIds).toContain("p1");

    const second = await request(app)
      .post("/api/courses/course-python-ai/lessons/p1/toggle")
      .set(headers);
    expect(second.status).toBe(200);
    expect(second.body.enrollment.completedLessonIds).not.toContain("p1");
  });
});
