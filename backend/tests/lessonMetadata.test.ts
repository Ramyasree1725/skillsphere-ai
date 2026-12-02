import { describe, expect, it } from "vitest";
import { SEED_COURSES } from "../src/services/learningService.js";

describe("Seeded Lesson Metadata", () => {
  it("ensures every lesson has positive duration and a video URL", () => {
    for (const course of SEED_COURSES) {
      expect(course.lessons.length).toBeGreaterThan(0);
      for (const lesson of course.lessons) {
        expect(lesson.durationMinutes).toBeGreaterThan(0);
        expect(lesson.videoUrl.startsWith("https://")).toBe(true);
      }
    }
  });
});
