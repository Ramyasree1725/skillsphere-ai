import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Roadmaps Progress API", () => {
  const app = createApp();
  const headers = { "x-user-id": `rm_${Date.now()}` };

  it("toggles milestone completion twice to add and remove", async () => {
    const first = await request(app)
      .post("/api/roadmaps/mern-stack/milestones/m1/toggle")
      .set(headers);
    expect(first.status).toBe(200);
    expect(first.body.completedMilestoneIds).toContain("m1");

    const second = await request(app)
      .post("/api/roadmaps/mern-stack/milestones/m1/toggle")
      .set(headers);
    expect(second.status).toBe(200);
    expect(second.body.completedMilestoneIds).not.toContain("m1");
  });

  it("returns 404 for unknown roadmap slug", async () => {
    const res = await request(app)
      .post("/api/roadmaps/unknown-track/milestones/m1/toggle")
      .set(headers);
    expect(res.status).toBe(404);
  });
});
