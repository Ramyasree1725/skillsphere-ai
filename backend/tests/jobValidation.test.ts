import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Job Creation Validation", () => {
  const app = createApp();

  it("rejects short job titles with 400", async () => {
    const res = await request(app).post("/api/jobs").send({
      title: "JS",
      company: "A",
      description: "hi",
    });
    expect(res.status).toBe(400);
  });
});
