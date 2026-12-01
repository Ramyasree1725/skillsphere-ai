import { describe, expect, it } from "vitest";
import { AssessmentModel } from "../src/models/Assessment.js";
import { QuestionModel } from "../src/models/Question.js";

describe("Assessment & Question Schemas", () => {
  it("applies default duration and Beginner difficulty", () => {
    const doc = new AssessmentModel({ title: "TS Check", track: "MERN" });
    expect(doc.difficulty).toBe("Beginner");
    expect(doc.durationMinutes).toBe(20);
    expect(doc.validateSync()).toBeUndefined();
  });

  it("validates QuestionModel required fields", () => {
    const q = new QuestionModel({
      topic: "React",
      prompt: "What hook manages local state?",
      options: ["useState", "useMemo"],
      correctIndex: 0,
    });
    expect(q.validateSync()).toBeUndefined();
  });
});
