export interface ProjectTemplate {
  id: string;
  slug: string;
  title: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  stack: string[];
  description: string;
  checklist: string[];
}

export interface ProjectSubmissionState {
  userId: string;
  projectId: string;
  githubRepoUrl: string;
  completedChecklistItems: string[];
  mentorFeedback: string;
  status: "In Progress" | "Submitted" | "Approved";
}

export const PROJECT_TEMPLATES: ProjectTemplate[] = [
  {
    id: "proj-weather",
    slug: "weather-dashboard",
    title: "Real-Time Weather Dashboard",
    difficulty: "Beginner",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    description: "Responsive weather dashboard with city search, 5-day forecast, and loading skeletons.",
    checklist: ["City search input", "Forecast cards", "Error & empty states", "Responsive layout"],
  },
  {
    id: "proj-ecommerce",
    slug: "mern-ecommerce",
    title: "Full-Stack E-Commerce Store",
    difficulty: "Intermediate",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    description: "Catalog, cart state, JWT auth, order history, and admin product dashboard.",
    checklist: ["Product catalog API", "JWT auth flow", "Cart & checkout state", "Order summary view"],
  },
  {
    id: "proj-fraud",
    slug: "ai-fraud-detection",
    title: "AI Fraud Detection Pipeline",
    difficulty: "Advanced",
    stack: ["Python", "FastAPI", "Scikit-Learn", "React"],
    description: "Real-time transaction anomaly scoring microservice with explainable risk dashboard.",
    checklist: ["FastAPI inference endpoint", "Feature validation", "Risk threshold alerts", "Analytics chart"],
  },
];

const projectSubmissions = new Map<string, ProjectSubmissionState>();

export function listProjects() {
  return PROJECT_TEMPLATES;
}

export function upsertProjectSubmission(
  userId: string,
  projectId: string,
  input: {
    githubRepoUrl?: string;
    completedChecklistItems?: string[];
    submit?: boolean;
  }
): ProjectSubmissionState | null {
  if (!PROJECT_TEMPLATES.some((p) => p.id === projectId)) return null;
  const key = `${userId}:${projectId}`;
  const current = projectSubmissions.get(key) ?? {
    userId,
    projectId,
    githubRepoUrl: "",
    completedChecklistItems: [],
    mentorFeedback: "",
    status: "In Progress",
  };
  if (typeof input.githubRepoUrl === "string") current.githubRepoUrl = input.githubRepoUrl;
  if (Array.isArray(input.completedChecklistItems)) {
    current.completedChecklistItems = input.completedChecklistItems;
  }
  if (input.submit) current.status = "Submitted";
  projectSubmissions.set(key, current);
  return current;
}

export function reviewProjectSubmission(
  userId: string,
  projectId: string,
  mentorFeedback: string,
  approved: boolean
) {
  const key = `${userId}:${projectId}`;
  const current = projectSubmissions.get(key);
  if (!current) return null;
  current.mentorFeedback = mentorFeedback;
  current.status = approved ? "Approved" : "In Progress";
  return current;
}

export function listUserProjectSubmissions(userId: string) {
  return Array.from(projectSubmissions.values()).filter((s) => s.userId === userId);
}
