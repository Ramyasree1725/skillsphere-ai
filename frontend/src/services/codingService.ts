import { apiClient } from "./api";

export interface CodingProblemItem {
  id: string;
  slug: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  languages: string[];
  description: string;
  sampleInput: string;
  sampleOutput: string;
}

export interface CodingSubmissionItem {
  id: string;
  problemId: string;
  language: string;
  status: string;
  passedTests: number;
  totalTests: number;
  executionMode: string;
  createdAt: string;
}

export async function fetchCodingProblems(): Promise<CodingProblemItem[]> {
  const { data } = await apiClient.get<{ success: boolean; problems: CodingProblemItem[] }>(
    "/coding/problems"
  );
  return data.problems;
}

export async function submitCodingSolution(payload: {
  problemId: string;
  language: string;
  code: string;
}): Promise<CodingSubmissionItem> {
  const { data } = await apiClient.post<{
    success: boolean;
    submission: CodingSubmissionItem;
  }>("/coding/submit", payload);
  return data.submission;
}

export async function fetchCodingSubmissions(): Promise<CodingSubmissionItem[]> {
  const { data } = await apiClient.get<{
    success: boolean;
    submissions: CodingSubmissionItem[];
  }>("/coding/submissions");
  return data.submissions;
}
