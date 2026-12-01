import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDatabase(): Promise<boolean> {
  try {
    await mongoose.connect(env.MONGODB_URI);
    console.log(`[DB] Connected to MongoDB`);
    return true;
  } catch (error) {
    console.warn(
      `[DB] MongoDB unavailable (${(error as Error).message}). Running in foundation preview mode.`
    );
    return false;
  }
}
