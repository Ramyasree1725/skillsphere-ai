import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Roadmap Per-User Isolation", () => {
  const app = createApp();

  it("tracks completed milestones separately per user", async () => {
    const userA = { "x-user-id": `rm_a_${Date.now()}` };
    const userB = { "x-user-id": `rm_b_${Date.now()}` };

    await request(app).post("/api/roadmaps/ai-ml/milestones/a1/toggle").set(userA);

    const listA = await request(app).get("/api/roadmaps").set(userA);
    const listB = await request(app).get("/api/roadmaps").set(userB);
    const rmA = listA.body.roadmaps.find((r: { slug: string }) => r.slug === "ai-ml");
    const rmB = listB.body.roadmaps.find((r: { slug: string }) => r.slug === "ai-ml");

    expect(rmA.completedMilestoneIds).toContain("a1");
    expect(rmB.completedMilestoneIds).toEqual([]);
  });
});
