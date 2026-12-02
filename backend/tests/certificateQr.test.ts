import { describe, expect, it } from "vitest";
import { buildVerificationUrl, generateCertificateCode } from "../src/utils/certificateQr.js";

describe("Certificate QR Helpers", () => {
  it("generates an uppercase SSAI-prefixed code", () => {
    const code = generateCertificateCode("user-1", "MERN Mastery");
    expect(code).toMatch(/^SSAI-[A-F0-9]{10}$/);
  });

  it("builds a clean verification URL without duplicate slashes", () => {
    const url = buildVerificationUrl("SSAI-1234567890", "http://localhost:5173/");
    expect(url).toBe("http://localhost:5173/verify-certificate/SSAI-1234567890");
  });
});
