import { apiClient } from "./api";

export interface CareerGuideResponse {
  target_role: string;
  readiness_percent: number;
  matched_skills: string[];
  skill_gaps: string[];
  recommended_next_step: string;
  ai_roadmap?: string | null;
  engine: string;
}

export interface CodeReviewResponse {
  language: string;
  line_count: number;
  suggestions: string[];
  ai_explanation?: string | null;
  summary: string;
  engine: string;
}

export interface InterviewFeedbackResponse {
  question: string;
  word_count: number;
  score: number;
  feedback: string;
  engine: string;
}

export interface ResumeEnhanceResponse {
  title: string;
  bullets: string[];
  engine: string;
}

export async function analyzeCareerGuide(payload: {
  targetRole: string;
  currentSkills: string[];
}): Promise<CareerGuideResponse> {
  const { data } = await apiClient.post<{ success: boolean; data: CareerGuideResponse }>(
    "/ai/career-guide",
    payload
  );
  return data.data;
}

export async function reviewCodeSnippet(payload: {
  language: string;
  code: string;
}): Promise<CodeReviewResponse> {
  const { data } = await apiClient.post<{ success: boolean; data: CodeReviewResponse }>(
    "/ai/code-review",
    payload
  );
  return data.data;
}

export async function evaluateInterviewAnswer(payload: {
  question: string;
  answer: string;
}): Promise<InterviewFeedbackResponse> {
  const { data } = await apiClient.post<{
    success: boolean;
    data: InterviewFeedbackResponse;
  }>("/ai/interview-feedback", payload);
  return data.data;
}

export async function enhanceResumeBullets(payload: {
  title: string;
  rawDescription: string;
}): Promise<ResumeEnhanceResponse> {
  const { data } = await apiClient.post<{ success: boolean; data: ResumeEnhanceResponse }>(
    "/ai/resume-enhance",
    payload
  );
  return data.data;
}
