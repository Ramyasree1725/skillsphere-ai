import { describe, expect, it } from "vitest";
import { ProjectModel } from "../src/models/Project.js";
import { ProjectSubmissionModel } from "../src/models/ProjectSubmission.js";

describe("Project & ProjectSubmission Schemas", () => {
  it("applies default Beginner difficulty on ProjectModel", () => {
    const proj = new ProjectModel({
      slug: "task-tracker",
      title: "Task Tracker",
      description: "Build a Kanban board.",
    });
    expect(proj.difficulty).toBe("Beginner");
    expect(proj.validateSync()).toBeUndefined();
  });

  it("applies default In Progress status on ProjectSubmissionModel", () => {
    const sub = new ProjectSubmissionModel({ userId: "u-1", projectId: "p-1" });
    expect(sub.status).toBe("In Progress");
    expect(sub.validateSync()).toBeUndefined();
  });
});
