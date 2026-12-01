import mongoose, { Document, Schema } from "mongoose";

export interface IPortfolio extends Document {
  userId: string;
  username: string;
  headline: string;
  about: string;
  skills: string[];
  featuredProjects: string[];
  githubUrl: string;
  linkedinUrl: string;
}

const portfolioSchema = new Schema<IPortfolio>(
  {
    userId: { type: String, required: true, unique: true },
    username: { type: String, required: true, unique: true, lowercase: true },
    headline: { type: String, default: "Full-Stack Developer" },
    about: { type: String, default: "" },
    skills: { type: [String], default: [] },
    featuredProjects: { type: [String], default: [] },
    githubUrl: { type: String, default: "" },
    linkedinUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

export const PortfolioModel =
  mongoose.models.Portfolio ||
  mongoose.model<IPortfolio>("Portfolio", portfolioSchema);
