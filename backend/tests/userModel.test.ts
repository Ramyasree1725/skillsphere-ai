import { describe, expect, it } from "vitest";
import { UserModel } from "../src/models/User.js";

describe("UserModel Schema Validation", () => {
  it("applies default student role and unverified flag", () => {
    const user = new UserModel({
      name: "Schema Tester",
      email: "schema@skillsphere.ai",
      passwordHash: "hashed",
    });
    expect(user.role).toBe("student");
    expect(user.isVerified).toBe(false);
    expect(user.validateSync()).toBeUndefined();
  });

  it("rejects invalid role enum values", () => {
    const user = new UserModel({
      name: "Bad Role",
      email: "bad@skillsphere.ai",
      passwordHash: "hashed",
      role: "superhacker",
    });
    const err = user.validateSync();
    expect(err?.errors.role).toBeDefined();
  });
});
