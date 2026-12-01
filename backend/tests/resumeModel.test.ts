import { describe, expect, it } from "vitest";
import { ResumeModel } from "../src/models/Resume.js";

describe("ResumeModel Schema", () => {
  it("defaults template to minimal-ats", () => {
    const doc = new ResumeModel({
      userId: "u-1",
      fullName: "Ramya Sri",
      email: "ramya@skillsphere.ai",
    });
    expect(doc.template).toBe("minimal-ats");
    expect(doc.validateSync()).toBeUndefined();
  });

  it("rejects invalid template enum", () => {
    const doc = new ResumeModel({
      userId: "u-2",
      fullName: "Test",
      email: "t@skillsphere.ai",
      template: "unknown-template",
    });
    expect(doc.validateSync()?.errors.template).toBeDefined();
  });
});
