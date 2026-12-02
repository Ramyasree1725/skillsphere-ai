import { describe, expect, it } from "vitest";
import { CertificateModel } from "../src/models/Certificate.js";

describe("CertificateModel Schema", () => {
  it("sets verified=true and issuedAt by default", () => {
    const doc = new CertificateModel({
      certificateId: "SSAI-ABCDEF1234",
      userId: "u-1",
      recipientName: "Ramya Sri",
      courseTitle: "MERN + TypeScript Mastery",
    });
    expect(doc.verified).toBe(true);
    expect(doc.issuedAt).toBeInstanceOf(Date);
    expect(doc.validateSync()).toBeUndefined();
  });
});
