import { describe, expect, it } from "vitest";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../src/utils/jwt.js";

describe("JWT Token Utilities", () => {
  it("signs and verifies refresh tokens cleanly", () => {
    const payload = { id: "u-10", email: "jwt@skillsphere.ai", role: "student" as const };
    const access = signAccessToken(payload);
    const refresh = signRefreshToken(payload);

    expect(access.split(".").length).toBe(3);
    const decoded = verifyRefreshToken(refresh);
    expect(decoded.email).toBe(payload.email);
    expect(decoded.role).toBe("student");
  });

  it("throws on malformed refresh tokens", () => {
    expect(() => verifyRefreshToken("invalid.token.value")).toThrow();
  });
});
