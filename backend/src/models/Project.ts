import mongoose, { Document, Schema } from "mongoose";

export interface IProject extends Document {
  slug: string;
  title: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  stack: string[];
  description: string;
  checklist: string[];
}

const projectSchema = new Schema<IProject>(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    difficulty: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },
    stack: { type: [String], default: [] },
    description: { type: String, required: true },
    checklist: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const ProjectModel =
  mongoose.models.Project || mongoose.model<IProject>("Project", projectSchema);
