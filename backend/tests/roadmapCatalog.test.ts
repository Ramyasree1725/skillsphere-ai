import { describe, expect, it } from "vitest";
import { SEED_ROADMAPS } from "../src/services/learningService.js";

describe("Seeded Roadmaps Catalog", () => {
  it("has unique slugs and positive milestone hours", () => {
    const slugs = new Set(SEED_ROADMAPS.map((r) => r.slug));
    expect(slugs.size).toBe(SEED_ROADMAPS.length);
    for (const rm of SEED_ROADMAPS) {
      expect(rm.milestones.length).toBeGreaterThan(0);
      for (const m of rm.milestones) {
        expect(m.estimatedHours).toBeGreaterThan(0);
      }
    }
  });
});
