import { describe, expect, it } from "vitest";
import {
  getQuestionsByFilter,
  gradeSubmission,
} from "../src/services/assessmentService.js";

describe("Assessment Service Scoring & Filtering", () => {
  it("filters questions by difficulty without exposing correctIndex", () => {
    const beginner = getQuestionsByFilter(undefined, "Beginner");
    expect(beginner.length).toBeGreaterThan(0);
    expect("correctIndex" in beginner[0]).toBe(false);
  });

  it("assigns Beginner skillLevel when answers are incorrect", () => {
    const res = gradeSubmission("u-assess-1", "TypeScript", { q1: 3 });
    expect(res.percentage).toBe(0);
    expect(res.skillLevel).toBe("Beginner");
  });
});
