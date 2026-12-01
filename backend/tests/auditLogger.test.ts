import { describe, expect, it } from "vitest";
import { listAuditEvents, recordAuditEvent } from "../src/middleware/auditLogger.js";

describe("Admin Audit Logger Helper", () => {
  it("records audit events with newest entry first", () => {
    const created = recordAuditEvent({
      actorId: "admin-42",
      actorRole: "admin",
      action: "COURSE_APPROVED",
      target: "course-mern-ts",
      details: "Approved MERN course for catalog",
    });

    const events = listAuditEvents();
    expect(events[0].id).toBe(created.id);
    expect(events[0].action).toBe("COURSE_APPROVED");
  });
});
