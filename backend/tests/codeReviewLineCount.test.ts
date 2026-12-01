import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("AI Code Review Line Count", () => {
  const app = createApp();

  it("reports accurate line_count for multi-line snippets", async () => {
    const res = await request(app).post("/api/ai/code-review").send({
      language: "JavaScript",
      code: "const a = 1;\nconst b = 2;\nconsole.log(a + b);",
    });
    expect(res.status).toBe(200);
    expect(res.body.data.line_count).toBe(3);
  });
});
