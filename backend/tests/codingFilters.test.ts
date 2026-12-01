import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Coding Problem Filters & Submission History", () => {
  const app = createApp();

  it("filters coding problems by difficulty", async () => {
    const res = await request(app).get("/api/coding/problems?difficulty=Easy");
    expect(res.status).toBe(200);
    expect(res.body.problems.every((p: { difficulty: string }) => p.difficulty === "Easy")).toBe(true);
  });

  it("isolates coding submission history per user", async () => {
    const userA = { "x-user-id": `code_a_${Date.now()}` };
    const userB = { "x-user-id": `code_b_${Date.now()}` };

    await request(app).post("/api/coding/submit").set(userA).send({
      problemId: "prob-two-sum",
      language: "python",
      code: "def solve(): return [0, 1]",
    });

    const histA = await request(app).get("/api/coding/submissions").set(userA);
    const histB = await request(app).get("/api/coding/submissions").set(userB);
    expect(histA.body.submissions.length).toBe(1);
    expect(histB.body.submissions.length).toBe(0);
  });
});
