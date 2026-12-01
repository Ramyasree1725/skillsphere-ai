import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Project Builder API", () => {
  const app = createApp();

  it("lists projects and handles submission & mentor review", async () => {
    const listRes = await request(app).get("/api/projects");
    expect(listRes.status).toBe(200);
    const projectId = listRes.body.projects[0].id as string;

    const subRes = await request(app)
      .post(`/api/projects/${projectId}/submit`)
      .set({ "x-user-id": "student-p1" })
      .send({
        githubRepoUrl: "https://github.com/Ramyasree1725/skillsphere-ai",
        completedChecklistItems: ["City search input"],
        submit: true,
      });
    expect(subRes.status).toBe(200);
    expect(subRes.body.submission.status).toBe("Submitted");
  });
});
