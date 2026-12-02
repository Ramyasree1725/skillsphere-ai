import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("User Job Applications Tracking", () => {
  const app = createApp();

  it("lists applications submitted by the current user", async () => {
    const headers = { "x-user-id": `track_${Date.now()}` };
    await request(app).post("/api/jobs/job-1/apply").set(headers).send({ coverNote: "Hi" });

    const list = await request(app).get("/api/jobs/applications/me").set(headers);
    expect(list.status).toBe(200);
    expect(list.body.applications.length).toBe(1);
    expect(list.body.applications[0].targetId).toBe("job-1");
  });
});
