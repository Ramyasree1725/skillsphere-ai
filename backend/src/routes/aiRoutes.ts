import axios from "axios";
import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import { env } from "../config/env.js";
import { ApiError } from "../middleware/errorHandler.js";

export const aiRouter = Router();

const careerGuideSchema = z.object({
  currentSkills: z.array(z.string()).default([]),
  interests: z.array(z.string()).default([]),
  targetRole: z.string().min(2),
});

const codeReviewSchema = z.object({
  language: z.string().min(1),
  code: z.string().min(1),
});

const interviewSchema = z.object({
  question: z.string().min(3),
  answer: z.string().min(1),
});

const resumeSchema = z.object({
  title: z.string().min(2),
  rawDescription: z.string().min(5),
});

const chatSchema = z.object({
  message: z.string().min(1),
});

async function forwardToAiService<T>(
  path: string,
  payload: unknown,
  fallback: () => T
): Promise<T> {
  try {
    const response = await axios.post<T>(`${env.AI_SERVICE_URL}${path}`, payload, {
      timeout: 12000,
      headers: { "X-AI-Service-Key": env.AI_SERVICE_API_KEY },
    });
    return response.data;
  } catch {
    return fallback();
  }
}

function validateBody<T>(schema: z.ZodSchema<T>, body: unknown): T {
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    throw new ApiError(400, parsed.error.issues[0]?.message || "Invalid request payload");
  }
  return parsed.data;
}

aiRouter.post("/career-guide", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = validateBody(careerGuideSchema, req.body);
    const result = await forwardToAiService(
      "/career/analyze",
      {
        current_skills: data.currentSkills,
        interests: data.interests,
        target_role: data.targetRole,
      },
      () => {
        const expected = ["TypeScript", "React", "Node.js", "Express", "MongoDB", "Docker"];
        const current = new Set(data.currentSkills.map((s) => s.trim().toLowerCase()));
        const matched = expected.filter((s) => current.has(s.toLowerCase()));
        const gaps = expected.filter((s) => !current.has(s.toLowerCase()));
        return {
          target_role: data.targetRole,
          readiness_percent: Math.round((matched.length / expected.length) * 100),
          matched_skills: matched,
          skill_gaps: gaps,
          recommended_next_step: gaps.length
            ? `Learn ${gaps[0]} next to close your primary skill gap.`
            : "All core baseline skills covered!",
          engine: "backend_fallback",
        };
      }
    );
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});

aiRouter.post("/code-review", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = validateBody(codeReviewSchema, req.body);
    const result = await forwardToAiService(
      "/code-review/evaluate",
      { language: data.language, code: data.code },
      () => ({
        language: data.language,
        line_count: data.code.split("\n").length,
        suggestions: [
          "Keep functions small and single-purpose with clear edge-case handling.",
          "Avoid nested loops where hash maps or sets can achieve O(n) lookup.",
        ],
        summary: "Static review generated via backend fallback (start FastAPI for full AI analysis).",
        engine: "backend_fallback",
      })
    );
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});

aiRouter.post("/interview-feedback", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = validateBody(interviewSchema, req.body);
    const result = await forwardToAiService(
      "/interview/feedback",
      { question: data.question, answer: data.answer },
      () => ({
        question: data.question,
        word_count: data.answer.trim().split(/\s+/).length,
        score: 7,
        feedback: "Good start. Structure your answer with STAR (Situation, Task, Action, Result) and mention measurable impact.",
        engine: "backend_fallback",
      })
    );
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});

aiRouter.post("/resume-enhance", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = validateBody(resumeSchema, req.body);
    const result = await forwardToAiService(
      "/assistant/resume-enhance",
      { title: data.title, raw_description: data.rawDescription },
      () => ({
        title: data.title,
        bullets: [
          `Architected and delivered ${data.title} using TypeScript, React, Node.js, and MongoDB.`,
          "Implemented role-based JWT security, input validation, and responsive Dark Neon UI components.",
        ],
        engine: "backend_fallback",
      })
    );
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});

aiRouter.post("/chat", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = validateBody(chatSchema, req.body);
    const result = await forwardToAiService(
      "/assistant/chat",
      { message: data.message },
      () => ({
        reply:
          "Focus on closing your top skill gap first, practice coding daily, and build 2–3 deployed projects on GitHub.",
        engine: "backend_fallback",
      })
    );
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});
