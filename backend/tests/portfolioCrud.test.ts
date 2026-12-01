import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Portfolio CRUD API", () => {
  const app = createApp();

  it("returns default portfolio on GET /api/portfolios", async () => {
    const res = await request(app).get("/api/portfolios");
    expect(res.status).toBe(200);
    expect(res.body.portfolio.username).toBeTruthy();
  });

  it("rejects 1-character username on PUT /api/portfolios", async () => {
    const res = await request(app).put("/api/portfolios").send({
      username: "a",
      headline: "Dev",
    });
    expect(res.status).toBe(400);
  });
});
