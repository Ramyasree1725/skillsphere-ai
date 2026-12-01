import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Project Checklist Progress API", () => {
  const app = createApp();

  it("keeps status In Progress when submit flag is false", async () => {
    const res = await request(app)
      .post("/api/projects/proj-weather/submit")
      .set({ "x-user-id": `chk_${Date.now()}` })
      .send({
        completedChecklistItems: ["City search input", "Forecast cards"],
        submit: false,
      });
    expect(res.status).toBe(200);
    expect(res.body.submission.status).toBe("In Progress");
    expect(res.body.submission.completedChecklistItems).toHaveLength(2);
  });

  it("returns 404 for unknown projectId", async () => {
    const res = await request(app)
      .post("/api/projects/proj-unknown/submit")
      .send({ completedChecklistItems: [] });
    expect(res.status).toBe(404);
  });
});
