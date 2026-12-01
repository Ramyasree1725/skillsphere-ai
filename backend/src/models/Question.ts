import mongoose, { Document, Schema } from "mongoose";

export interface IQuestion extends Document {
  topic: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const questionSchema = new Schema<IQuestion>(
  {
    topic: { type: String, required: true, index: true },
    difficulty: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },
    prompt: { type: String, required: true },
    options: { type: [String], required: true },
    correctIndex: { type: Number, required: true },
    explanation: { type: String, default: "" },
  },
  { timestamps: true }
);

export const QuestionModel =
  mongoose.models.Question ||
  mongoose.model<IQuestion>("Question", questionSchema);
