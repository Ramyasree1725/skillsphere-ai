import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().default(5000),
  CLIENT_URL: z.string().default("http://localhost:5173"),
  MONGODB_URI: z.string().default("mongodb://localhost:27017/skillsphere_ai"),
  JWT_SECRET: z.string().default("dev_only_change_in_production_secret"),
  JWT_EXPIRES_IN: z.string().default("7d"),
  AI_SERVICE_URL: z.string().default("http://localhost:8000"),
  AI_SERVICE_API_KEY: z.string().default("dev_internal_ai_key"),
});

export const env = envSchema.parse(process.env);
