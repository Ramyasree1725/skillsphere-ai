import mongoose, { Document, Schema } from "mongoose";

export interface IAuditLog extends Document {
  actorId: string;
  actorRole: string;
  action: string;
  target: string;
  details: string;
}

const auditLogSchema = new Schema<IAuditLog>(
  {
    actorId: { type: String, required: true },
    actorRole: { type: String, required: true },
    action: { type: String, required: true },
    target: { type: String, required: true },
    details: { type: String, default: "" },
  },
  { timestamps: true }
);

export const AuditLogModel =
  mongoose.models.AuditLog ||
  mongoose.model<IAuditLog>("AuditLog", auditLogSchema);
