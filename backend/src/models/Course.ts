import mongoose, { Document, Schema } from "mongoose";

export interface ILesson {
  id: string;
  title: string;
  durationMinutes: number;
  videoUrl: string;
  summary: string;
}

export interface ICourse extends Document {
  slug: string;
  title: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  instructorName: string;
  description: string;
  lessons: ILesson[];
  ratingAverage: number;
  ratingCount: number;
}

const lessonSchema = new Schema<ILesson>(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    durationMinutes: { type: Number, required: true },
    videoUrl: { type: String, required: true },
    summary: { type: String, default: "" },
  },
  { _id: false }
);

const courseSchema = new Schema<ICourse>(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    level: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },
    instructorName: { type: String, required: true },
    description: { type: String, required: true },
    lessons: { type: [lessonSchema], default: [] },
    ratingAverage: { type: Number, default: 4.8 },
    ratingCount: { type: Number, default: 12 },
  },
  { timestamps: true }
);

export const CourseModel =
  mongoose.models.Course || mongoose.model<ICourse>("Course", courseSchema);
