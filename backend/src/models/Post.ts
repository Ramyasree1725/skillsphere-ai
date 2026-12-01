import mongoose, { Document, Schema } from "mongoose";

export interface IComment {
  id: string;
  authorName: string;
  body: string;
  createdAt: Date;
}

export interface IPost extends Document {
  authorId: string;
  authorName: string;
  title: string;
  body: string;
  category: "Q&A" | "Study Group" | "Project Showcase";
  upvotes: number;
  comments: IComment[];
}

const commentSchema = new Schema<IComment>(
  {
    id: { type: String, required: true },
    authorName: { type: String, required: true },
    body: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const postSchema = new Schema<IPost>(
  {
    authorId: { type: String, required: true },
    authorName: { type: String, required: true },
    title: { type: String, required: true },
    body: { type: String, required: true },
    category: {
      type: String,
      enum: ["Q&A", "Study Group", "Project Showcase"],
      default: "Q&A",
    },
    upvotes: { type: Number, default: 0 },
    comments: { type: [commentSchema], default: [] },
  },
  { timestamps: true }
);

export const PostModel =
  mongoose.models.Post || mongoose.model<IPost>("Post", postSchema);
