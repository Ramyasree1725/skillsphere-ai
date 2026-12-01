import { describe, expect, it } from "vitest";
import { ApplicationModel } from "../src/models/Application.js";
import { InternshipModel } from "../src/models/Internship.js";
import { JobModel } from "../src/models/Job.js";

describe("Job, Internship & Application Schemas", () => {
  it("applies default Remote values on JobModel and InternshipModel", () => {
    const job = new JobModel({
      recruiterId: "r-1",
      title: "Backend Developer",
      company: "NovaCloud",
      description: "Build TypeScript APIs.",
    });
    const intern = new InternshipModel({
      recruiterId: "r-1",
      title: "Frontend Intern",
      organization: "PixelForge",
    });
    expect(job.location).toBe("Remote");
    expect(intern.mode).toBe("Remote");
    expect(job.validateSync()).toBeUndefined();
    expect(intern.validateSync()).toBeUndefined();
  });

  it("defaults ApplicationModel status to Applied", () => {
    const appDoc = new ApplicationModel({
      userId: "u-1",
      targetType: "job",
      targetId: "job-1",
    });
    expect(appDoc.status).toBe("Applied");
    expect(appDoc.validateSync()).toBeUndefined();
  });
});
