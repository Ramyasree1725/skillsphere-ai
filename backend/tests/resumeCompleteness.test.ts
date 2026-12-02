import { describe, expect, it } from "vitest";
import { computeCompleteness, getResume } from "../src/services/resumeService.js";

describe("Resume Completeness Calculator", () => {
  it("computes partial score when sections are missing", () => {
    const score = computeCompleteness({
      userId: "u-r1",
      template: "minimal-ats",
      fullName: "Ramya Sri",
      email: "ramya@skillsphere.ai",
      education: "",
      skills: ["React"],
      projects: [],
      certifications: [],
      experience: "",
    });
    expect(score).toBe(30);
  });

  it("returns default starter resume with 100 completeness", () => {
    const res = getResume("new-user-999");
    expect(res.completenessScore).toBe(100);
  });
});
