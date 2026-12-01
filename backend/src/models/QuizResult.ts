import mongoose, { Document, Schema } from "mongoose";

export interface IQuizResult extends Document {
  userId: string;
  topic: string;
  score: number;
  totalQuestions: number;
  percentage: number;
}

const quizResultSchema = new Schema<IQuizResult>(
  {
    userId: { type: String, required: true, index: true },
    topic: { type: String, required: true },
    score: { type: Number, required: true },
    totalQuestions: { type: Number, required: true },
    percentage: { type: Number, required: true },
  },
  { timestamps: true }
);

export const QuizResultModel =
  mongoose.models.QuizResult ||
  mongoose.model<IQuizResult>("QuizResult", quizResultSchema);
