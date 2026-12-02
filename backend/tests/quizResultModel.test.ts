import { describe, expect, it } from "vitest";
import { QuizResultModel } from "../src/models/QuizResult.js";

describe("QuizResultModel Schema", () => {
  it("validates complete quiz result documents", () => {
    const doc = new QuizResultModel({
      userId: "u-1",
      topic: "TypeScript",
      score: 4,
      totalQuestions: 5,
      percentage: 80,
    });
    expect(doc.validateSync()).toBeUndefined();
  });

  it("requires percentage field", () => {
    const doc = new QuizResultModel({ userId: "u-1", topic: "React", score: 2, totalQuestions: 3 });
    expect(doc.validateSync()?.errors.percentage).toBeDefined();
  });
});
