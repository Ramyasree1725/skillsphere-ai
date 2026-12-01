import { apiClient } from "./api";

export interface JobItem {
  id: string;
  title: string;
  company: string;
  location: string;
  category: string;
  skillsRequired: string[];
  salaryRange: string;
  description: string;
}

export interface InternshipItem {
  id: string;
  title: string;
  organization: string;
  mode: string;
  durationWeeks: number;
  skillsRequired: string[];
  stipend: string;
}

export async function fetchJobs(q?: string): Promise<JobItem[]> {
  const { data } = await apiClient.get<{ success: boolean; jobs: JobItem[] }>("/jobs", {
    params: q ? { q } : undefined,
  });
  return data.jobs;
}

export async function applyJob(jobId: string, coverNote: string) {
  const { data } = await apiClient.post(`/jobs/${jobId}/apply`, { coverNote });
  return data.application;
}

export async function createJobPosting(payload: Omit<JobItem, "id">) {
  const { data } = await apiClient.post("/jobs", payload);
  return data.job;
}

export async function fetchInternships(mode?: string): Promise<InternshipItem[]> {
  const { data } = await apiClient.get<{
    success: boolean;
    internships: InternshipItem[];
  }>("/internships", { params: mode ? { mode } : undefined });
  return data.internships;
}

export async function applyInternship(internshipId: string) {
  const { data } = await apiClient.post(`/internships/${internshipId}/apply`, {});
  return data.application;
}
