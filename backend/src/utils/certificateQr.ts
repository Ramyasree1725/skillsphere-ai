import crypto from "crypto";

export function generateCertificateCode(userId: string, courseTitle: string): string {
  const digest = crypto
    .createHash("sha256")
    .update(`${userId}:${courseTitle}:${Date.now()}`)
    .digest("hex")
    .slice(0, 10)
    .toUpperCase();
  return `SSAI-${digest}`;
}

export function buildVerificationUrl(certificateId: string, baseUrl: string): string {
  return `${baseUrl.replace(/\/$/, "")}/verify-certificate/${certificateId}`;
}
