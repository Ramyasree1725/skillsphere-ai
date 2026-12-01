import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Certificates Validation & Lookup API", () => {
  const app = createApp();

  it("rejects too-short recipient names with 400", async () => {
    const res = await request(app).post("/api/certificates/issue").send({
      recipientName: "A",
      courseTitle: "MERN",
    });
    expect(res.status).toBe(400);
  });

  it("returns 404 for unknown certificate verification ID", async () => {
    const res = await request(app).get("/api/certificates/verify/SSAI-0000000000");
    expect(res.status).toBe(404);
  });
});
