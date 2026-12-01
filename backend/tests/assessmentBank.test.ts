import { describe, expect, it } from "vitest";
import { QUESTION_BANK } from "../src/services/assessmentService.js";

describe("Seeded Assessment Question Bank", () => {
  it("contains valid options and in-bounds correctIndex for every question", () => {
    expect(QUESTION_BANK.length).toBeGreaterThanOrEqual(4);
    for (const q of QUESTION_BANK) {
      expect(q.options.length).toBeGreaterThanOrEqual(2);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
    }
  });
});
