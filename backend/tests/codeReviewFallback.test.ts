import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("AI Code Review Endpoint", () => {
  const app = createApp();

  it("rejects empty code snippets with 400", async () => {
    const res = await request(app).post("/api/ai/code-review").send({
      language: "JavaScript",
      code: "",
    });
    expect(res.status).toBe(400);
  });

  it("returns structured suggestions for valid snippets", async () => {
    const res = await request(app).post("/api/ai/code-review").send({
      language: "TypeScript",
      code: "export const add = (a: number, b: number) => a + b;",
    });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data.suggestions)).toBe(true);
  });
});
