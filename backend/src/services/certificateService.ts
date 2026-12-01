import { env } from "../config/env.js";
import { buildVerificationUrl, generateCertificateCode } from "../utils/certificateQr.js";

export interface CertificateRecord {
  certificateId: string;
  userId: string;
  recipientName: string;
  courseTitle: string;
  issuedAt: string;
  verified: boolean;
  verificationUrl: string;
  disclaimer: string;
}

const certificates = new Map<string, CertificateRecord>();

export function issueCertificate(
  userId: string,
  recipientName: string,
  courseTitle: string
): CertificateRecord {
  const certificateId = generateCertificateCode(userId, courseTitle);
  const record: CertificateRecord = {
    certificateId,
    userId,
    recipientName,
    courseTitle,
    issuedAt: new Date().toISOString(),
    verified: true,
    verificationUrl: buildVerificationUrl(certificateId, env.CLIENT_URL),
    disclaimer:
      "SkillSphere AI course completion certificate issued under platform rules; not an accredited university degree.",
  };
  certificates.set(certificateId, record);
  return record;
}

export function listUserCertificates(userId: string): CertificateRecord[] {
  return Array.from(certificates.values()).filter((c) => c.userId === userId);
}

export function verifyCertificate(certificateId: string): CertificateRecord | null {
  return certificates.get(certificateId) ?? null;
}
