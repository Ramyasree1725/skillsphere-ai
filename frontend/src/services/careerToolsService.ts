import { apiClient } from "./api";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  difficulty: string;
  stack: string[];
  description: string;
  checklist: string[];
}

export interface PortfolioItem {
  username: string;
  headline: string;
  about: string;
  skills: string[];
  featuredProjects: string[];
  githubUrl: string;
  linkedinUrl: string;
}

export interface CertificateItem {
  certificateId: string;
  recipientName: string;
  courseTitle: string;
  issuedAt: string;
  verified: boolean;
  verificationUrl: string;
  disclaimer: string;
}

export async function fetchProjects(): Promise<ProjectItem[]> {
  const { data } = await apiClient.get<{ success: boolean; projects: ProjectItem[] }>(
    "/projects"
  );
  return data.projects;
}

export async function submitProjectWork(
  projectId: string,
  payload: { githubRepoUrl: string; completedChecklistItems: string[]; submit?: boolean }
) {
  const { data } = await apiClient.post(`/projects/${projectId}/submit`, payload);
  return data.submission;
}

export async function fetchPortfolio(): Promise<PortfolioItem> {
  const { data } = await apiClient.get<{ success: boolean; portfolio: PortfolioItem }>(
    "/portfolios"
  );
  return data.portfolio;
}

export async function savePortfolio(payload: PortfolioItem): Promise<PortfolioItem> {
  const { data } = await apiClient.put<{ success: boolean; portfolio: PortfolioItem }>(
    "/portfolios",
    payload
  );
  return data.portfolio;
}

export async function fetchCertificates(): Promise<CertificateItem[]> {
  const { data } = await apiClient.get<{
    success: boolean;
    certificates: CertificateItem[];
  }>("/certificates");
  return data.certificates;
}

export async function issueCertificate(payload: {
  recipientName: string;
  courseTitle: string;
}): Promise<CertificateItem> {
  const { data } = await apiClient.post<{
    success: boolean;
    certificate: CertificateItem;
  }>("/certificates/issue", payload);
  return data.certificate;
}
