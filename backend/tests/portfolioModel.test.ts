import { describe, expect, it } from "vitest";
import { PortfolioModel } from "../src/models/Portfolio.js";

describe("PortfolioModel Schema", () => {
  it("lowercases username and sets default headline", () => {
    const doc = new PortfolioModel({ userId: "u-1", username: "RamyaDev" });
    expect(doc.username).toBe("ramyadev");
    expect(doc.headline).toBe("Full-Stack Developer");
    expect(doc.validateSync()).toBeUndefined();
  });
});
