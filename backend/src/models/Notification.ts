import mongoose, { Document, Schema } from "mongoose";

export interface INotification extends Document {
  userId: string;
  type: "course" | "interview" | "job" | "community" | "system";
  title: string;
  message: string;
  read: boolean;
}

const notificationSchema = new Schema<INotification>(
  {
    userId: { type: String, required: true, index: true },
    type: {
      type: String,
      enum: ["course", "interview", "job", "community", "system"],
      default: "system",
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const NotificationModel =
  mongoose.models.Notification ||
  mongoose.model<INotification>("Notification", notificationSchema);
