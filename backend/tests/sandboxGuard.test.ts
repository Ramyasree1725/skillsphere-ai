import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Coding Sandbox Guards", () => {
  const app = createApp();

  it("rejects unsupported languages with 400", async () => {
    const res = await request(app).post("/api/coding/submit").send({
      problemId: "prob-two-sum",
      language: "bash",
      code: "rm -rf /",
    });
    expect(res.status).toBe(400);
  });

  it("returns 404 for unknown coding problemId", async () => {
    const res = await request(app).post("/api/coding/submit").send({
      problemId: "prob-does-not-exist",
      language: "python",
      code: "print('hello')",
    });
    expect(res.status).toBe(404);
  });
});
