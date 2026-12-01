import { describe, expect, it } from "vitest";
import { loginUser, registerUser } from "../src/services/authService.js";

describe("Password Verification & Email Normalization", () => {
  it("logs in regardless of email casing and rejects wrong passwords", async () => {
    const email = `hash_${Date.now()}@SkillSphere.AI`;
    await registerUser({
      name: "Hash Tester",
      email,
      password: "SecurePassword99",
      role: "student",
    });

    const ok = await loginUser({
      email: email.toLowerCase(),
      password: "SecurePassword99",
    });
    expect(ok.user.email).toBe(email.toLowerCase());

    await expect(
      loginUser({ email, password: "WrongPassword" })
    ).rejects.toThrow("Invalid email or password");
  });
});
