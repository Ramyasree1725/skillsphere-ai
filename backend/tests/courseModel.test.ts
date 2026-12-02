import { describe, expect, it } from "vitest";
import { CourseModel } from "../src/models/Course.js";
import { EnrollmentModel } from "../src/models/Enrollment.js";

describe("Course & Enrollment Schemas", () => {
  it("applies default Beginner level on CourseModel", () => {
    const course = new CourseModel({
      slug: "ts-basics",
      title: "TypeScript Basics",
      category: "Web Development",
      instructorName: "Ananya",
      description: "Learn TypeScript types cleanly.",
    });
    expect(course.level).toBe("Beginner");
    expect(course.validateSync()).toBeUndefined();
  });

  it("rejects out-of-range rating on EnrollmentModel", () => {
    const enrollment = new EnrollmentModel({
      userId: "u-1",
      courseId: "c-1",
      rating: 6,
    });
    const err = enrollment.validateSync();
    expect(err?.errors.rating).toBeDefined();
  });
});
