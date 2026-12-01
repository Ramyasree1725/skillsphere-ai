import mongoose, { Document, Schema } from "mongoose";

export interface IReport extends Document {
  reporterId: string;
  targetType: "post" | "comment" | "course" | "job";
  targetId: string;
  reason: string;
  status: "Open" | "Resolved" | "Dismissed";
}

const reportSchema = new Schema<IReport>(
  {
    reporterId: { type: String, required: true },
    targetType: {
      type: String,
      enum: ["post", "comment", "course", "job"],
      required: true,
    },
    targetId: { type: String, required: true },
    reason: { type: String, required: true },
    status: {
      type: String,
      enum: ["Open", "Resolved", "Dismissed"],
      default: "Open",
    },
  },
  { timestamps: true }
);

export const ReportModel =
  mongoose.models.Report || mongoose.model<IReport>("Report", reportSchema);
