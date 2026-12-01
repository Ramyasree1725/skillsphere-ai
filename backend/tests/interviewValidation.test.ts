import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("AI Interview Feedback Validation", () => {
  const app = createApp();

  it("rejects empty answer with 400", async () => {
    const res = await request(app).post("/api/ai/interview-feedback").send({
      question: "Explain JWT",
      answer: "",
    });
    expect(res.status).toBe(400);
  });
});
