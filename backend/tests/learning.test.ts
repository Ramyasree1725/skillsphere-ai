import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Phase 3 Courses & Roadmaps API", () => {
  const app = createApp();
  const headers = { "x-user-id": `student_${Date.now()}` };

  it("lists courses, enrolls, toggles lesson completion, and updates notes", async () => {
    const list = await request(app).get("/api/courses").set(headers);
    expect(list.status).toBe(200);
    expect(list.body.courses.length).toBeGreaterThan(0);

    const courseId = list.body.courses[0].id as string;
    const lessonId = list.body.courses[0].lessons[0].id as string;

    const enroll = await request(app).post(`/api/courses/${courseId}/enroll`).set(headers);
    expect(enroll.status).toBe(201);

    const toggle = await request(app)
      .post(`/api/courses/${courseId}/lessons/${lessonId}/toggle`)
      .set(headers);
    expect(toggle.status).toBe(200);
    expect(toggle.body.enrollment.completedLessonIds).toContain(lessonId);

    const prefs = await request(app)
      .patch(`/api/courses/${courseId}/preferences`)
      .set(headers)
      .send({ bookmarked: true, notes: "Great TypeScript overview", rating: 5 });
    expect(prefs.status).toBe(200);
    expect(prefs.body.enrollment.bookmarked).toBe(true);
  });

  it("lists roadmaps and toggles milestone completion", async () => {
    const list = await request(app).get("/api/roadmaps").set(headers);
    expect(list.status).toBe(200);
    const slug = list.body.roadmaps[0].slug as string;
    const milestoneId = list.body.roadmaps[0].milestones[0].id as string;

    const toggle = await request(app)
      .post(`/api/roadmaps/${slug}/milestones/${milestoneId}/toggle`)
      .set(headers);
    expect(toggle.status).toBe(200);
    expect(toggle.body.completedMilestoneIds).toContain(milestoneId);
  });
});
