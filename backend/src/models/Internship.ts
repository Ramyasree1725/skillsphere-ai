import mongoose, { Document, Schema } from "mongoose";

export interface IInternship extends Document {
  recruiterId: string;
  title: string;
  organization: string;
  mode: "Remote" | "Onsite" | "Hybrid";
  durationWeeks: number;
  skillsRequired: string[];
  stipend: string;
}

const internshipSchema = new Schema<IInternship>(
  {
    recruiterId: { type: String, required: true, index: true },
    title: { type: String, required: true },
    organization: { type: String, required: true },
    mode: {
      type: String,
      enum: ["Remote", "Onsite", "Hybrid"],
      default: "Remote",
    },
    durationWeeks: { type: Number, default: 12 },
    skillsRequired: { type: [String], default: [] },
    stipend: { type: String, default: "Paid" },
  },
  { timestamps: true }
);

export const InternshipModel =
  mongoose.models.Internship ||
  mongoose.model<IInternship>("Internship", internshipSchema);
