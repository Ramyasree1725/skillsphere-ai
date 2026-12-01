import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Internship Creation Validation", () => {
  const app = createApp();

  it("rejects durationWeeks below 4 with 400", async () => {
    const res = await request(app).post("/api/internships").send({
      title: "Short Intern",
      organization: "TestOrg",
      durationWeeks: 1,
    });
    expect(res.status).toBe(400);
  });
});
