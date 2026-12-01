import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Coding Submission History Ordering", () => {
  const app = createApp();

  it("returns newest submission first", async () => {
    const headers = { "x-user-id": `ord_${Date.now()}` };
    await request(app).post("/api/coding/submit").set(headers).send({
      problemId: "prob-two-sum",
      language: "javascript",
      code: "function solve() { return [0, 1]; }",
    });
    await request(app).post("/api/coding/submit").set(headers).send({
      problemId: "prob-valid-parens",
      language: "python",
      code: "def solve(): return True",
    });

    const hist = await request(app).get("/api/coding/submissions").set(headers);
    expect(hist.status).toBe(200);
    expect(hist.body.submissions[0].problemId).toBe("prob-valid-parens");
  });
});
