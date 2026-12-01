import mongoose, { Document, Schema } from "mongoose";

export interface IJob extends Document {
  recruiterId: string;
  title: string;
  company: string;
  location: string;
  category: string;
  skillsRequired: string[];
  salaryRange: string;
  description: string;
}

const jobSchema = new Schema<IJob>(
  {
    recruiterId: { type: String, required: true, index: true },
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String, default: "Remote" },
    category: { type: String, default: "Full-Stack" },
    skillsRequired: { type: [String], default: [] },
    salaryRange: { type: String, default: "Competitive" },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

export const JobModel =
  mongoose.models.Job || mongoose.model<IJob>("Job", jobSchema);
