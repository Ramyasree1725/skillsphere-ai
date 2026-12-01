import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Course Bookmarks & Notes Isolation", () => {
  const app = createApp();

  it("persists bookmark and study notes per user", async () => {
    const userA = { "x-user-id": `note_a_${Date.now()}` };
    const userB = { "x-user-id": `note_b_${Date.now()}` };

    await request(app)
      .patch("/api/courses/course-python-ai/preferences")
      .set(userA)
      .send({ bookmarked: true, notes: "Review Pydantic validators" });

    const listA = await request(app).get("/api/courses").set(userA);
    const courseA = listA.body.courses.find((c: { id: string }) => c.id === "course-python-ai");
    expect(courseA.bookmarked).toBe(true);
    expect(courseA.notes).toBe("Review Pydantic validators");

    const listB = await request(app).get("/api/courses").set(userB);
    const courseB = listB.body.courses.find((c: { id: string }) => c.id === "course-python-ai");
    expect(courseB.bookmarked).toBe(false);
  });
});
