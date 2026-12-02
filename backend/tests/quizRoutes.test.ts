import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Quiz Engine Routes", () => {
  const app = createApp();

  it("filters questions by topic and rejects negative answer index", async () => {
    const list = await request(app).get("/api/quizzes?topic=React");
    expect(list.status).toBe(200);
    expect(list.body.questions.length).toBeGreaterThanOrEqual(1);

    const bad = await request(app)
      .post("/api/quizzes/submit")
      .send({ topic: "React", answers: { q4: -1 } });
    expect(bad.status).toBe(400);
  });
});
