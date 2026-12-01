import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Jobs & Internships API", () => {
  const app = createApp();
  const headers = { "x-user-id": `cand_${Date.now()}` };

  it("lists jobs, applies once, and prevents duplicate applications", async () => {
    const jobsRes = await request(app).get("/api/jobs");
    expect(jobsRes.status).toBe(200);
    const jobId = jobsRes.body.jobs[0].id as string;

    const first = await request(app)
      .post(`/api/jobs/${jobId}/apply`)
      .set(headers)
      .send({ coverNote: "Excited to contribute!" });
    expect(first.status).toBe(201);

    const dup = await request(app)
      .post(`/api/jobs/${jobId}/apply`)
      .set(headers)
      .send({ coverNote: "Duplicate" });
    expect(dup.status).toBe(409);
  });
});
