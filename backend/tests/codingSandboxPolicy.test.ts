import { describe, expect, it } from "vitest";
import { submitCodeToSandbox } from "../src/services/codingService.js";

describe("Coding Sandbox Verdict Policy", () => {
  it("marks incomplete snippets as Wrong Answer and valid solutions Accepted", () => {
    const wrong = submitCodeToSandbox("u1", "prob-two-sum", "python", "x = 1");
    expect(wrong?.status).toBe("Wrong Answer");

    const ok = submitCodeToSandbox(
      "u1",
      "prob-two-sum",
      "python",
      "def solve(nums): return [0, 1]"
    );
    expect(ok?.status).toBe("Accepted");
  });
});
