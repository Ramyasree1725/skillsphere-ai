import { describe, expect, it } from "vitest";
import { getAnalyticsOverview } from "../src/services/analyticsService.js";

describe("Learning Analytics Service", () => {
  it("returns 7 weekly hours entries and positive goal targets", () => {
    const overview = getAnalyticsOverview();
    expect(overview.weeklyHours).toHaveLength(7);
    expect(overview.monthlyGoalHours).toBeGreaterThan(0);
    expect(overview.skillBreakdown.length).toBeGreaterThanOrEqual(3);
  });
});
