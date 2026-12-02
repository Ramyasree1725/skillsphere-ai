import { describe, expect, it } from "vitest";
import { gradeSubmission } from "../src/services/assessmentService.js";

describe("Assessment SkillLevel Thresholds", () => {
  it("assigns Advanced skillLevel when score is >= 80%", () => {
    const res = gradeSubmission("u-adv", "MongoDB", { q3: 0 });
    expect(res.percentage).toBe(100);
    expect(res.skillLevel).toBe("Advanced");
  });
});
