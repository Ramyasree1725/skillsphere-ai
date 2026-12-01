import mongoose, { Document, Schema } from "mongoose";

export interface IApplication extends Document {
  userId: string;
  targetType: "job" | "internship";
  targetId: string;
  status: "Applied" | "Shortlisted" | "Interview" | "Accepted" | "Rejected";
  coverNote: string;
}

const applicationSchema = new Schema<IApplication>(
  {
    userId: { type: String, required: true, index: true },
    targetType: { type: String, enum: ["job", "internship"], required: true },
    targetId: { type: String, required: true, index: true },
    status: {
      type: String,
      enum: ["Applied", "Shortlisted", "Interview", "Accepted", "Rejected"],
      default: "Applied",
    },
    coverNote: { type: String, default: "" },
  },
  { timestamps: true }
);

export const ApplicationModel =
  mongoose.models.Application ||
  mongoose.model<IApplication>("Application", applicationSchema);
