import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Interview Prep & Feedback APIs", () => {
  const app = createApp();

  it("lists mock interview questions", async () => {
    const res = await request(app).get("/api/interviews");
    expect(res.status).toBe(200);
    expect(res.body.questions.length).toBeGreaterThanOrEqual(3);
  });

  it("evaluates interview answer via /api/ai/interview-feedback", async () => {
    const res = await request(app).post("/api/ai/interview-feedback").send({
      question: "Explain JWT auth",
      answer: "We sign short-lived JWT access tokens and verify role claims in middleware.",
    });
    expect(res.status).toBe(200);
    expect(res.body.data.score).toBeGreaterThan(0);
  });
});
