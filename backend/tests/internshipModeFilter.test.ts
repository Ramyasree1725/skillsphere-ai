import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Internship Hybrid Mode Filter", () => {
  const app = createApp();

  it("returns Hybrid internships when mode=Hybrid", async () => {
    const res = await request(app).get("/api/internships?mode=Hybrid");
    expect(res.status).toBe(200);
    expect(res.body.internships.every((i: { mode: string }) => i.mode === "Hybrid")).toBe(true);
  });
});
