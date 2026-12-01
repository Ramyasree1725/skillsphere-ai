export interface PortfolioRecord {
  userId: string;
  username: string;
  headline: string;
  about: string;
  skills: string[];
  featuredProjects: string[];
  githubUrl: string;
  linkedinUrl: string;
}

const portfoliosByUser = new Map<string, PortfolioRecord>();
const portfoliosBySlug = new Map<string, PortfolioRecord>();

export function getPortfolioByUser(userId: string): PortfolioRecord {
  return (
    portfoliosByUser.get(userId) ?? {
      userId,
      username: "skillsphere-learner",
      headline: "Full-Stack MERN & AI Developer",
      about: "Building scalable TypeScript, React, Node.js, and FastAPI applications.",
      skills: ["TypeScript", "React", "Node.js", "MongoDB", "FastAPI"],
      featuredProjects: ["SkillSphere AI", "E-Commerce Platform"],
      githubUrl: "https://github.com/Ramyasree1725",
      linkedinUrl: "https://linkedin.com",
    }
  );
}

export function savePortfolio(userId: string, payload: Omit<PortfolioRecord, "userId">): PortfolioRecord {
  const normalizedSlug = payload.username.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-");
  const record: PortfolioRecord = { userId, ...payload, username: normalizedSlug };
  portfoliosByUser.set(userId, record);
  portfoliosBySlug.set(normalizedSlug, record);
  return record;
}

export function getPublicPortfolio(username: string): PortfolioRecord | null {
  return portfoliosBySlug.get(username.trim().toLowerCase()) ?? null;
}
