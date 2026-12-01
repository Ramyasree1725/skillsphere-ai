import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { env } from "../config/env.js";
import { ApiError } from "../middleware/errorHandler.js";
import { UserModel, UserRole } from "../models/User.js";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../utils/jwt.js";

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isVerified: boolean;
  avatarUrl: string;
  bio: string;
  skills: string[];
  githubUrl: string;
  linkedinUrl: string;
}

interface InMemoryUserRecord extends PublicUser {
  passwordHash: string;
}

const memoryUsers = new Map<string, InMemoryUserRecord>();

function isMongoReady(): boolean {
  return mongoose.connection.readyState === 1;
}

function toPublicUser(doc: {
  _id?: unknown;
  id?: string;
  name: string;
  email: string;
  role: UserRole;
  isVerified?: boolean;
  avatarUrl?: string;
  bio?: string;
  skills?: string[];
  githubUrl?: string;
  linkedinUrl?: string;
}): PublicUser {
  return {
    id: doc.id ?? String(doc._id),
    name: doc.name,
    email: doc.email,
    role: doc.role,
    isVerified: Boolean(doc.isVerified),
    avatarUrl: doc.avatarUrl || "",
    bio: doc.bio || "",
    skills: doc.skills || [],
    githubUrl: doc.githubUrl || "",
    linkedinUrl: doc.linkedinUrl || "",
  };
}

function issueTokens(user: PublicUser) {
  const payload = { id: user.id, email: user.email, role: user.role };
  return {
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload),
  };
}

export async function registerUser(input: {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}) {
  const email = input.email.trim().toLowerCase();
  const passwordHash = await bcrypt.hash(input.password, env.BCRYPT_SALT_ROUNDS);

  if (isMongoReady()) {
    const existing = await UserModel.findOne({ email });
    if (existing) {
      throw new ApiError(409, "An account with this email already exists");
    }
    const created = await UserModel.create({
      name: input.name.trim(),
      email,
      passwordHash,
      role: input.role,
    });
    const user = toPublicUser(created);
    return { user, ...issueTokens(user), storage: "mongodb" };
  }

  if (memoryUsers.has(email)) {
    throw new ApiError(409, "An account with this email already exists");
  }
  const record: InMemoryUserRecord = {
    id: `mem-${memoryUsers.size + 1}`,
    name: input.name.trim(),
    email,
    passwordHash,
    role: input.role,
    isVerified: false,
    avatarUrl: "",
    bio: "",
    skills: [],
    githubUrl: "",
    linkedinUrl: "",
  };
  memoryUsers.set(email, record);
  const user = toPublicUser(record);
  return { user, ...issueTokens(user), storage: "in_memory_preview" };
}

export async function loginUser(input: { email: string; password: string }) {
  const email = input.email.trim().toLowerCase();

  if (isMongoReady()) {
    const doc = await UserModel.findOne({ email });
    if (!doc) {
      throw new ApiError(401, "Invalid email or password");
    }
    const ok = await bcrypt.compare(input.password, doc.passwordHash);
    if (!ok) {
      throw new ApiError(401, "Invalid email or password");
    }
    const user = toPublicUser(doc);
    return { user, ...issueTokens(user) };
  }

  const record = memoryUsers.get(email);
  if (!record) {
    throw new ApiError(401, "Invalid email or password");
  }
  const ok = await bcrypt.compare(input.password, record.passwordHash);
  if (!ok) {
    throw new ApiError(401, "Invalid email or password");
  }
  const user = toPublicUser(record);
  return { user, ...issueTokens(user) };
}

export async function refreshAccessToken(token: string) {
  try {
    const payload = verifyRefreshToken(token);
    return {
      accessToken: signAccessToken({
        id: payload.id,
        email: payload.email,
        role: payload.role,
      }),
    };
  } catch {
    throw new ApiError(401, "Invalid or expired refresh token");
  }
}

export async function getUserProfile(userId: string, email: string): Promise<PublicUser> {
  if (isMongoReady()) {
    const doc = await UserModel.findById(userId);
    if (!doc) throw new ApiError(404, "User profile not found");
    return toPublicUser(doc);
  }
  const record = memoryUsers.get(email.toLowerCase());
  if (!record) throw new ApiError(404, "User profile not found");
  return toPublicUser(record);
}

export async function updateUserProfile(
  userId: string,
  email: string,
  updates: Partial<Pick<PublicUser, "name" | "bio" | "skills" | "githubUrl" | "linkedinUrl" | "avatarUrl">>
): Promise<PublicUser> {
  if (isMongoReady()) {
    const doc = await UserModel.findByIdAndUpdate(userId, updates, { new: true });
    if (!doc) throw new ApiError(404, "User profile not found");
    return toPublicUser(doc);
  }
  const record = memoryUsers.get(email.toLowerCase());
  if (!record) throw new ApiError(404, "User profile not found");
  Object.assign(record, updates);
  return toPublicUser(record);
}
