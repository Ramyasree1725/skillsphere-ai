import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Community Posts Validation & Categories", () => {
  const app = createApp();

  it("creates a Study Group post", async () => {
    const res = await request(app).post("/api/community/posts").send({
      title: "Weekend TypeScript Study Group",
      body: "Joining together to practice backend Zod schemas.",
      category: "Study Group",
    });
    expect(res.status).toBe(201);
    expect(res.body.post.category).toBe("Study Group");
  });

  it("returns 404 when upvoting an unknown post", async () => {
    const res = await request(app).post("/api/community/posts/post-missing/upvote");
    expect(res.status).toBe(404);
  });
});
