import mongoose, { Document, Schema } from "mongoose";

export interface IResume extends Document {
  userId: string;
  template: "modern-dark" | "minimal-ats" | "developer-grid";
  fullName: string;
  email: string;
  education: string;
  skills: string[];
  projects: string[];
  certifications: string[];
  experience: string;
  completenessScore: number;
}

const resumeSchema = new Schema<IResume>(
  {
    userId: { type: String, required: true, unique: true },
    template: {
      type: String,
      enum: ["modern-dark", "minimal-ats", "developer-grid"],
      default: "minimal-ats",
    },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    education: { type: String, default: "" },
    skills: { type: [String], default: [] },
    projects: { type: [String], default: [] },
    certifications: { type: [String], default: [] },
    experience: { type: String, default: "" },
    completenessScore: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const ResumeModel =
  mongoose.models.Resume || mongoose.model<IResume>("Resume", resumeSchema);
