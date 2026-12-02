import { describe, expect, it } from "vitest";
import { CodeReviewModel } from "../src/models/CodeReview.js";

describe("CodeReviewModel Schema", () => {
  it("applies rule_based default engine and passes validation", () => {
    const doc = new CodeReviewModel({
      userId: "u-1",
      language: "TypeScript",
      code: "const x = 1;",
      suggestions: ["Use descriptive names"],
    });
    expect(doc.engine).toBe("rule_based");
    expect(doc.validateSync()).toBeUndefined();
  });
});
