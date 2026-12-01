import mongoose, { Document, Schema } from "mongoose";

export interface IMockInterview extends Document {
  userId: string;
  category: "Technical" | "HR" | "Coding";
  question: string;
  answer: string;
  score: number;
  feedback: string;
}

const mockInterviewSchema = new Schema<IMockInterview>(
  {
    userId: { type: String, required: true, index: true },
    category: {
      type: String,
      enum: ["Technical", "HR", "Coding"],
      default: "Technical",
    },
    question: { type: String, required: true },
    answer: { type: String, required: true },
    score: { type: Number, min: 0, max: 10, default: 0 },
    feedback: { type: String, default: "" },
  },
  { timestamps: true }
);

export const MockInterviewModel =
  mongoose.models.MockInterview ||
  mongoose.model<IMockInterview>("MockInterview", mockInterviewSchema);
