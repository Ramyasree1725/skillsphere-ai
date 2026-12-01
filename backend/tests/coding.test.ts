import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Coding Playground API", () => {
  const app = createApp();

  it("lists coding problems and records isolated sandbox submissions", async () => {
    const listRes = await request(app).get("/api/coding/problems");
    expect(listRes.status).toBe(200);
    const problemId = listRes.body.problems[0].id as string;

    const subRes = await request(app).post("/api/coding/submit").send({
      problemId,
      language: "javascript",
      code: "function solve(nums, target) { return [0, 1]; }",
    });
    expect(subRes.status).toBe(201);
    expect(subRes.body.submission.executionMode).toBe("isolated_sandbox_contract");
  });
});
