export interface BackendModuleSpec {
  id: number;
  name: string;
  mountPath: string;
  phase: number;
  summary: string;
}

export const BACKEND_MODULES: BackendModuleSpec[] = [
  { id: 1, name: "Authentication", mountPath: "/auth", phase: 2, summary: "Register, login, JWT refresh, password reset" },
  { id: 1, name: "Users & Profiles", mountPath: "/users", phase: 2, summary: "User profiles, avatars, account settings" },
  { id: 2, name: "Student Dashboard", mountPath: "/dashboard", phase: 3, summary: "Aggregated learning, coding, and career metrics" },
  { id: 3, name: "AI Career Guide", mountPath: "/ai/career-guide", phase: 5, summary: "Career recommendations and skill gap analysis" },
  { id: 4, name: "Skill Assessment", mountPath: "/assessments", phase: 4, summary: "Initial evaluations and timed technical tests" },
  { id: 5, name: "Learning Roadmaps", mountPath: "/roadmaps", phase: 3, summary: "Personalized role & stack roadmaps" },
  { id: 6, name: "Courses & Lessons", mountPath: "/courses", phase: 3, summary: "Video courses, enrollments, bookmarks, reviews" },
  { id: 7, name: "Coding Playground", mountPath: "/coding", phase: 4, summary: "Problems, test cases, isolated sandbox dispatch" },
  { id: 8, name: "AI Code Review", mountPath: "/ai/code-review", phase: 4, summary: "Complexity, readability, and best-practice feedback" },
  { id: 9, name: "Project Builder", mountPath: "/projects", phase: 6, summary: "Guided projects, checklists, GitHub submissions" },
  { id: 10, name: "Resume Builder", mountPath: "/resumes", phase: 6, summary: "Resume templates, completeness checks, PDF export" },
  { id: 11, name: "Portfolio Builder", mountPath: "/portfolios", phase: 6, summary: "Public portfolio URLs and showcase sections" },
  { id: 12, name: "Interview Prep", mountPath: "/interviews", phase: 5, summary: "Mock interviews and AI feedback reports" },
  { id: 13, name: "Quiz System", mountPath: "/quizzes", phase: 4, summary: "Topic quizzes, scoring, and leaderboards" },
  { id: 14, name: "Progress Analytics", mountPath: "/analytics", phase: 9, summary: "Daily, weekly, and monthly learning reports" },
  { id: 15, name: "Certificates", mountPath: "/certificates", phase: 6, summary: "Platform certificates and QR verification" },
  { id: 16, name: "Job Portal", mountPath: "/jobs", phase: 7, summary: "Job postings, filters, and recruiter applications" },
  { id: 17, name: "Internship Portal", mountPath: "/internships", phase: 7, summary: "Internship listings and tracking" },
  { id: 18, name: "Student Community", mountPath: "/community", phase: 8, summary: "Q&A forums, study groups, upvotes, moderation" },
  { id: 19, name: "Notifications", mountPath: "/notifications", phase: 8, summary: "In-app Socket.IO alerts and email triggers" },
  { id: 20, name: "Admin Panel", mountPath: "/admin", phase: 9, summary: "User management, moderation, audit logs, reports" },
];
