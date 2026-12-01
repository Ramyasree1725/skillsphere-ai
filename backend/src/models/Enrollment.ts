import mongoose, { Document, Schema } from "mongoose";

export interface IEnrollment extends Document {
  userId: string;
  courseId: string;
  completedLessonIds: string[];
  bookmarked: boolean;
  notes: string;
  rating?: number;
  review?: string;
}

const enrollmentSchema = new Schema<IEnrollment>(
  {
    userId: { type: String, required: true, index: true },
    courseId: { type: String, required: true, index: true },
    completedLessonIds: { type: [String], default: [] },
    bookmarked: { type: Boolean, default: false },
    notes: { type: String, default: "" },
    rating: { type: Number, min: 1, max: 5 },
    review: { type: String, default: "" },
  },
  { timestamps: true }
);

enrollmentSchema.index({ userId: 1, courseId: 1 }, { unique: true });

export const EnrollmentModel =
  mongoose.models.Enrollment ||
  mongoose.model<IEnrollment>("Enrollment", enrollmentSchema);
