export interface ResumeData {
  userId: string;
  template: "modern-dark" | "minimal-ats" | "developer-grid";
  fullName: string;
  email: string;
  education: string;
  skills: string[];
  projects: string[];
  certifications: string[];
  experience: string;
  completenessScore: number;
}

const resumeStore = new Map<string, ResumeData>();

export function computeCompleteness(data: Omit<ResumeData, "completenessScore">): number {
  let score = 0;
  if (data.fullName.trim()) score += 15;
  if (data.email.trim()) score += 15;
  if (data.education.trim()) score += 15;
  if (data.skills.length >= 3) score += 20;
  if (data.projects.length >= 1) score += 20;
  if (data.certifications.length >= 1 || data.experience.trim()) score += 15;
  return Math.min(100, score);
}

export function getResume(userId: string): ResumeData {
  return (
    resumeStore.get(userId) ?? {
      userId,
      template: "minimal-ats",
      fullName: "SkillSphere Student",
      email: "student@skillsphere.ai",
      education: "B.Tech Computer Science",
      skills: ["TypeScript", "React", "Node.js", "MongoDB"],
      projects: ["SkillSphere AI Full-Stack Ecosystem"],
      certifications: ["MERN Stack Foundations"],
      experience: "Software Engineering Intern",
      completenessScore: 100,
    }
  );
}

export function saveResume(
  userId: string,
  payload: Omit<ResumeData, "userId" | "completenessScore">
): ResumeData {
  const completenessScore = computeCompleteness({ userId, ...payload });
  const saved: ResumeData = { userId, ...payload, completenessScore };
  resumeStore.set(userId, saved);
  return saved;
}
