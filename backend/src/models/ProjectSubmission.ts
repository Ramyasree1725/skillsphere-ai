import mongoose, { Document, Schema } from "mongoose";

export interface IProjectSubmission extends Document {
  userId: string;
  projectId: string;
  githubRepoUrl: string;
  completedChecklistItems: string[];
  mentorFeedback: string;
  status: "In Progress" | "Submitted" | "Approved";
}

const projectSubmissionSchema = new Schema<IProjectSubmission>(
  {
    userId: { type: String, required: true, index: true },
    projectId: { type: String, required: true, index: true },
    githubRepoUrl: { type: String, default: "" },
    completedChecklistItems: { type: [String], default: [] },
    mentorFeedback: { type: String, default: "" },
    status: {
      type: String,
      enum: ["In Progress", "Submitted", "Approved"],
      default: "In Progress",
    },
  },
  { timestamps: true }
);

export const ProjectSubmissionModel =
  mongoose.models.ProjectSubmission ||
  mongoose.model<IProjectSubmission>("ProjectSubmission", projectSubmissionSchema);
