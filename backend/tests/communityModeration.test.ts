import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Community Comments & Reporting API", () => {
  const app = createApp();

  it("adds a comment to an existing post and submits a report", async () => {
    const commentRes = await request(app)
      .post("/api/community/posts/post-1/comments")
      .send({ body: "Rotate refresh tokens on every use!" });
    expect(commentRes.status).toBe(201);
    expect(commentRes.body.post.comments.length).toBeGreaterThanOrEqual(2);

    const reportRes = await request(app).post("/api/community/report").send({
      targetType: "post",
      targetId: "post-1",
      reason: "Off-topic spam check",
    });
    expect(reportRes.status).toBe(201);
    expect(reportRes.body.report.status).toBe("Open");
  });

  it("returns 404 when commenting on an unknown post", async () => {
    const res = await request(app)
      .post("/api/community/posts/unknown-post/comments")
      .send({ body: "Hello" });
    expect(res.status).toBe(404);
  });
});
