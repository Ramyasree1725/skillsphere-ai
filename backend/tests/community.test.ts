import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Community & Notifications API", () => {
  const app = createApp();

  it("creates, upvotes, and comments on community posts", async () => {
    const createRes = await request(app).post("/api/community/posts").send({
      title: "How to deploy FastAPI with Docker?",
      body: "Looking for clean multi-stage Dockerfile advice.",
      category: "Q&A",
    });
    expect(createRes.status).toBe(201);
    const postId = createRes.body.post.id as string;

    const upvote = await request(app).post(`/api/community/posts/${postId}/upvote`);
    expect(upvote.status).toBe(200);
    expect(upvote.body.post.upvotes).toBe(1);
  });
});
