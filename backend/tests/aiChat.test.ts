import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("AI Career Mentor Chat API", () => {
  const app = createApp();

  it("rejects empty chat messages with 400", async () => {
    const res = await request(app).post("/api/ai/chat").send({ message: "" });
    expect(res.status).toBe(400);
  });

  it("returns helpful career guidance for valid messages", async () => {
    const res = await request(app).post("/api/ai/chat").send({
      message: "How should I prepare for MERN interviews?",
    });
    expect(res.status).toBe(200);
    expect(typeof res.body.data.reply).toBe("string");
    expect(res.body.data.reply.length).toBeGreaterThan(10);
  });
});
