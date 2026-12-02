import { describe, expect, it } from "vitest";
import { AuditLogModel } from "../src/models/AuditLog.js";
import { NotificationModel } from "../src/models/Notification.js";
import { PostModel } from "../src/models/Post.js";
import { ReportModel } from "../src/models/Report.js";

describe("Community & Admin Mongoose Schemas", () => {
  it("validates PostModel and NotificationModel defaults", () => {
    const post = new PostModel({
      authorId: "u-1",
      authorName: "Ramya",
      title: "MERN Question",
      body: "How to optimize MongoDB indexes?",
    });
    const notif = new NotificationModel({
      userId: "u-1",
      title: "Welcome",
      message: "Your roadmap is ready",
    });
    expect(post.category).toBe("Q&A");
    expect(notif.read).toBe(false);
    expect(post.validateSync()).toBeUndefined();
    expect(notif.validateSync()).toBeUndefined();
  });

  it("validates ReportModel and AuditLogModel defaults", () => {
    const report = new ReportModel({
      reporterId: "u-2",
      targetType: "post",
      targetId: "p-1",
      reason: "Duplicate post",
    });
    const audit = new AuditLogModel({
      actorId: "admin-1",
      actorRole: "admin",
      action: "USER_VERIFIED",
      target: "u-1",
    });
    expect(report.status).toBe("Open");
    expect(report.validateSync()).toBeUndefined();
    expect(audit.validateSync()).toBeUndefined();
  });
});
