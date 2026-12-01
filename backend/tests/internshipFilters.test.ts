import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Internship Portal API", () => {
  const app = createApp();
  const headers = { "x-user-id": `intern_cand_${Date.now()}` };

  it("filters internships by Remote mode", async () => {
    const res = await request(app).get("/api/internships?mode=Remote");
    expect(res.status).toBe(200);
    expect(res.body.internships.every((i: { mode: string }) => i.mode === "Remote")).toBe(true);
  });

  it("creates an internship and blocks duplicate applications", async () => {
    const created = await request(app).post("/api/internships").send({
      title: "Backend Node.js Intern",
      organization: "SkillSphere Studio",
      mode: "Remote",
      durationWeeks: 12,
      skillsRequired: ["Node.js", "TypeScript"],
      stipend: "₹18,000 / month",
    });
    expect(created.status).toBe(201);

    const id = created.body.internship.id as string;
    const first = await request(app).post(`/api/internships/${id}/apply`).set(headers).send({});
    expect(first.status).toBe(201);

    const dup = await request(app).post(`/api/internships/${id}/apply`).set(headers).send({});
    expect(dup.status).toBe(409);
  });
});
