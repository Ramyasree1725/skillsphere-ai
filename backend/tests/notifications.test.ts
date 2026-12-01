import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Notifications API", () => {
  const app = createApp();

  it("lists notifications and marks an item as read", async () => {
    const list = await request(app).get("/api/notifications");
    expect(list.status).toBe(200);
    expect(list.body.notifications.length).toBeGreaterThan(0);

    const id = list.body.notifications[0].id as string;
    const readRes = await request(app).patch(`/api/notifications/${id}/read`);
    expect(readRes.status).toBe(200);
    expect(readRes.body.notification.read).toBe(true);
  });

  it("returns 404 for unknown notification ID", async () => {
    const res = await request(app).patch("/api/notifications/unknown-id/read");
    expect(res.status).toBe(404);
  });
});
