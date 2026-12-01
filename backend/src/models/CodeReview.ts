import mongoose, { Document, Schema } from "mongoose";

export interface ICodeReview extends Document {
  userId: string;
  language: string;
  code: string;
  suggestions: string[];
  engine: string;
}

const codeReviewSchema = new Schema<ICodeReview>(
  {
    userId: { type: String, required: true, index: true },
    language: { type: String, required: true },
    code: { type: String, required: true },
    suggestions: { type: [String], default: [] },
    engine: { type: String, default: "rule_based" },
  },
  { timestamps: true }
);

export const CodeReviewModel =
  mongoose.models.CodeReview ||
  mongoose.model<ICodeReview>("CodeReview", codeReviewSchema);
