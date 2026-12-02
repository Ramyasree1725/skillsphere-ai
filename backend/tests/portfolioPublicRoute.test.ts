import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Public Portfolio Lookup", () => {
  const app = createApp();

  it("resolves public portfolio case-insensitively", async () => {
    const slug = `pubcase-${Date.now()}`;
    await request(app).put("/api/portfolios").send({
      username: slug,
      headline: "AI Developer",
    });
    const res = await request(app).get(`/api/portfolios/public/${slug.toUpperCase()}`);
    expect(res.status).toBe(200);
    expect(res.body.portfolio.username).toBe(slug);
  });
});
