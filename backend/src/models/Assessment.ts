import mongoose, { Document, Schema } from "mongoose";

export interface IAssessment extends Document {
  title: string;
  track: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  durationMinutes: number;
  questionIds: string[];
}

const assessmentSchema = new Schema<IAssessment>(
  {
    title: { type: String, required: true },
    track: { type: String, required: true },
    difficulty: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },
    durationMinutes: { type: Number, default: 20 },
    questionIds: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const AssessmentModel =
  mongoose.models.Assessment ||
  mongoose.model<IAssessment>("Assessment", assessmentSchema);
