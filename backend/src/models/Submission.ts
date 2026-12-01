import mongoose, { Document, Schema } from "mongoose";

export interface ISubmission extends Document {
  userId: string;
  problemId: string;
  language: string;
  code: string;
  status: "Accepted" | "Wrong Answer" | "Time Limit Exceeded" | "Queued";
  passedTests: number;
  totalTests: number;
}

const submissionSchema = new Schema<ISubmission>(
  {
    userId: { type: String, required: true, index: true },
    problemId: { type: String, required: true, index: true },
    language: { type: String, required: true },
    code: { type: String, required: true },
    status: {
      type: String,
      enum: ["Accepted", "Wrong Answer", "Time Limit Exceeded", "Queued"],
      default: "Queued",
    },
    passedTests: { type: Number, default: 0 },
    totalTests: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const SubmissionModel =
  mongoose.models.Submission ||
  mongoose.model<ISubmission>("Submission", submissionSchema);
