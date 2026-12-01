import mongoose, { Document, Schema } from "mongoose";

export interface ICertificate extends Document {
  certificateId: string;
  userId: string;
  recipientName: string;
  courseTitle: string;
  issuedAt: Date;
  verified: boolean;
}

const certificateSchema = new Schema<ICertificate>(
  {
    certificateId: { type: String, required: true, unique: true },
    userId: { type: String, required: true, index: true },
    recipientName: { type: String, required: true },
    courseTitle: { type: String, required: true },
    issuedAt: { type: Date, default: Date.now },
    verified: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const CertificateModel =
  mongoose.models.Certificate ||
  mongoose.model<ICertificate>("Certificate", certificateSchema);
