import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Project Mentor Review API", () => {
  const app = createApp();

  it("approves submitted project with mentor feedback", async () => {
    const studentId = `proj_stu_${Date.now()}`;
    await request(app)
      .post("/api/projects/proj-ecommerce/submit")
      .set({ "x-user-id": studentId })
      .send({
        githubRepoUrl: "https://github.com/Ramyasree1725/skillsphere-ai",
        completedChecklistItems: ["Product catalog API", "JWT auth flow"],
        submit: true,
      });

    const review = await request(app)
      .post("/api/projects/proj-ecommerce/review")
      .send({
        studentId,
        mentorFeedback: "Great modular Express routes and clean UI!",
        approved: true,
      });
    expect(review.status).toBe(200);
    expect(review.body.submission.status).toBe("Approved");
  });

  it("returns 404 when reviewing a non-existent submission", async () => {
    const res = await request(app)
      .post("/api/projects/proj-ecommerce/review")
      .send({
        studentId: "missing-student-xyz",
        mentorFeedback: "N/A",
        approved: false,
      });
    expect(res.status).toBe(404);
  });
});
