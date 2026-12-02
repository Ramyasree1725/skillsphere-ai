import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Quiz Leaderboard API", () => {
  const app = createApp();

  it("records quiz score and surfaces it on leaderboard", async () => {
    const userId = `quiz_user_${Date.now()}`;
    const submit = await request(app)
      .post("/api/quizzes/submit")
      .set({ "x-user-id": userId })
      .send({ topic: "MongoDB", answers: { q3: 0 } });
    expect(submit.status).toBe(200);
    expect(submit.body.result.percentage).toBe(100);

    const board = await request(app).get("/api/quizzes/leaderboard");
    expect(board.status).toBe(200);
    expect(board.body.leaderboard.some((r: { userId: string }) => r.userId === userId)).toBe(true);
  });
});
