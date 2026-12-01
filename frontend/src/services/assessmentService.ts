import { apiClient } from "./api";

export interface QuestionItem {
  id: string;
  topic: string;
  difficulty: string;
  prompt: string;
  options: string[];
  explanation: string;
}

export interface QuizGradeResult {
  score: number;
  totalQuestions: number;
  percentage: number;
  skillLevel: string;
  explanations: { questionId: string; correct: boolean; explanation: string }[];
}

export async function fetchQuestions(topic?: string): Promise<QuestionItem[]> {
  const { data } = await apiClient.get<{ success: boolean; questions: QuestionItem[] }>(
    "/assessments",
    { params: topic ? { topic } : undefined }
  );
  return data.questions;
}

export async function submitAssessment(
  topic: string,
  answers: Record<string, number>
): Promise<QuizGradeResult> {
  const { data } = await apiClient.post<{ success: boolean; result: QuizGradeResult }>(
    "/quizzes/submit",
    { topic, answers }
  );
  return data.result;
}
