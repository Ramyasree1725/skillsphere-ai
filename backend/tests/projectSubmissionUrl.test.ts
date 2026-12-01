import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Project GitHub URL Submission", () => {
  const app = createApp();

  it("persists githubRepoUrl in user project submissions", async () => {
    const headers = { "x-user-id": `gh_${Date.now()}` };
    const repo = "https://github.com/Ramyasree1725/skillsphere-ai";

    await request(app)
      .post("/api/projects/proj-fraud/submit")
      .set(headers)
      .send({ githubRepoUrl: repo, submit: true });

    const list = await request(app).get("/api/projects/submissions").set(headers);
    expect(list.status).toBe(200);
    expect(list.body.submissions[0].githubRepoUrl).toBe(repo);
  });
});
