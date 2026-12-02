import { describe, expect, it } from "vitest";
import { CodingProblemModel } from "../src/models/CodingProblem.js";
import { SubmissionModel } from "../src/models/Submission.js";

describe("CodingProblem & Submission Schemas", () => {
  it("sets default supported languages on CodingProblemModel", () => {
    const prob = new CodingProblemModel({
      slug: "reverse-string",
      title: "Reverse String",
      description: "Reverse an array of characters in-place.",
    });
    expect(prob.difficulty).toBe("Easy");
    expect(prob.languages).toContain("python");
    expect(prob.validateSync()).toBeUndefined();
  });

  it("sets default Queued status on SubmissionModel", () => {
    const sub = new SubmissionModel({
      userId: "u-1",
      problemId: "prob-1",
      language: "javascript",
      code: "return [];",
    });
    expect(sub.status).toBe("Queued");
    expect(sub.validateSync()).toBeUndefined();
  });
});
