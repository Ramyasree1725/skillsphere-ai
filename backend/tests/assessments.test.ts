import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Assessments & Quizzes API", () => {
  const app = createApp();

  it("fetches assessment questions and grades submission", async () => {
    const qRes = await request(app).get("/api/assessments?topic=TypeScript");
    expect(qRes.status).toBe(200);
    expect(qRes.body.questions.length).toBeGreaterThan(0);

    const submitRes = await request(app)
      .post("/api/quizzes/submit")
      .send({ topic: "TypeScript", answers: { q1: 1 } });
    expect(submitRes.status).toBe(200);
    expect(submitRes.body.result.percentage).toBe(100);
  });
});
