import { describe, expect, it } from "vitest";
import { MockInterviewModel } from "../src/models/MockInterview.js";

describe("MockInterviewModel Schema", () => {
  it("defaults category to Technical and validates bounds", () => {
    const doc = new MockInterviewModel({
      userId: "u-1",
      question: "Explain REST statelessness",
      answer: "Each request carries all auth and context needed.",
      score: 9,
    });
    expect(doc.category).toBe("Technical");
    expect(doc.validateSync()).toBeUndefined();
  });

  it("rejects scores greater than 10", () => {
    const doc = new MockInterviewModel({
      userId: "u-1",
      question: "Q",
      answer: "A",
      score: 15,
    });
    expect(doc.validateSync()?.errors.score).toBeDefined();
  });
});
