import mongoose, { Document, Schema } from "mongoose";

export interface ICodingProblem extends Document {
  slug: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  languages: string[];
  description: string;
  sampleInput: string;
  sampleOutput: string;
}

const codingProblemSchema = new Schema<ICodingProblem>(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Easy",
    },
    languages: { type: [String], default: ["javascript", "python", "java", "c"] },
    description: { type: String, required: true },
    sampleInput: { type: String, default: "" },
    sampleOutput: { type: String, default: "" },
  },
  { timestamps: true }
);

export const CodingProblemModel =
  mongoose.models.CodingProblem ||
  mongoose.model<ICodingProblem>("CodingProblem", codingProblemSchema);
