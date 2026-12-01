import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Certificates API", () => {
  const app = createApp();

  it("issues and verifies a unique certificate ID", async () => {
    const issueRes = await request(app).post("/api/certificates/issue").send({
      recipientName: "Ramya Sri",
      courseTitle: "Full-Stack MERN + TypeScript Mastery",
    });
    expect(issueRes.status).toBe(201);
    const certId = issueRes.body.certificate.certificateId as string;

    const verifyRes = await request(app).get(`/api/certificates/verify/${certId}`);
    expect(verifyRes.status).toBe(200);
    expect(verifyRes.body.certificate.verified).toBe(true);
  });
});
