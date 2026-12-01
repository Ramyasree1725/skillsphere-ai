export interface JobListing {
  id: string;
  recruiterId: string;
  title: string;
  company: string;
  location: string;
  category: string;
  skillsRequired: string[];
  salaryRange: string;
  description: string;
}

export interface InternshipListing {
  id: string;
  recruiterId: string;
  title: string;
  organization: string;
  mode: "Remote" | "Onsite" | "Hybrid";
  durationWeeks: number;
  skillsRequired: string[];
  stipend: string;
}

export interface ApplicationEntry {
  id: string;
  userId: string;
  targetType: "job" | "internship";
  targetId: string;
  status: "Applied" | "Shortlisted" | "Interview" | "Accepted" | "Rejected";
  coverNote: string;
  createdAt: string;
}

const jobs: JobListing[] = [
  {
    id: "job-1",
    recruiterId: "rec-1",
    title: "Junior MERN Stack Developer",
    company: "NovaCloud Labs",
    location: "Hyderabad / Hybrid",
    category: "Full-Stack",
    skillsRequired: ["React", "TypeScript", "Node.js", "MongoDB"],
    salaryRange: "6 - 9 LPA",
    description: "Build scalable customer dashboards and REST microservices.",
  },
  {
    id: "job-2",
    recruiterId: "rec-1",
    title: "Associate AI Backend Engineer",
    company: "SynthAI Systems",
    location: "Remote",
    category: "AI & Backend",
    skillsRequired: ["Python", "FastAPI", "Docker", "MongoDB"],
    salaryRange: "8 - 12 LPA",
    description: "Develop high-throughput FastAPI inference microservices.",
  },
];

const internships: InternshipListing[] = [
  {
    id: "intern-1",
    recruiterId: "rec-1",
    title: "Frontend TypeScript Intern",
    organization: "PixelForge Studio",
    mode: "Remote",
    durationWeeks: 12,
    skillsRequired: ["React", "TypeScript", "Tailwind CSS"],
    stipend: "₹15,000 / month",
  },
  {
    id: "intern-2",
    recruiterId: "rec-2",
    title: "Python AI Microservices Intern",
    organization: "DeepScale India",
    mode: "Hybrid",
    durationWeeks: 16,
    skillsRequired: ["Python", "FastAPI", "REST APIs"],
    stipend: "₹20,000 / month",
  },
];

const applications: ApplicationEntry[] = [];
const savedJobs = new Map<string, Set<string>>();

export function listJobs(query?: string, category?: string) {
  return jobs.filter((j) => {
    if (category && j.category.toLowerCase() !== category.toLowerCase()) return false;
    if (query) {
      const q = query.toLowerCase();
      return (
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.skillsRequired.some((s) => s.toLowerCase().includes(q))
      );
    }
    return true;
  });
}

export function createJob(recruiterId: string, payload: Omit<JobListing, "id" | "recruiterId">) {
  const item: JobListing = { id: `job-${jobs.length + 1}`, recruiterId, ...payload };
  jobs.unshift(item);
  return item;
}

export function listInternships(mode?: string) {
  if (!mode) return internships;
  return internships.filter((i) => i.mode.toLowerCase() === mode.toLowerCase());
}

export function createInternship(
  recruiterId: string,
  payload: Omit<InternshipListing, "id" | "recruiterId">
) {
  const item: InternshipListing = { id: `intern-${internships.length + 1}`, recruiterId, ...payload };
  internships.unshift(item);
  return item;
}

export function toggleSaveJob(userId: string, jobId: string): string[] {
  let set = savedJobs.get(userId);
  if (!set) {
    set = new Set();
    savedJobs.set(userId, set);
  }
  if (set.has(jobId)) set.delete(jobId);
  else set.add(jobId);
  return Array.from(set);
}

export function applyToOpportunity(
  userId: string,
  targetType: "job" | "internship",
  targetId: string,
  coverNote: string
): ApplicationEntry | { duplicate: true } {
  const exists = applications.some(
    (a) => a.userId === userId && a.targetType === targetType && a.targetId === targetId
  );
  if (exists) return { duplicate: true };
  const entry: ApplicationEntry = {
    id: `app-${applications.length + 1}`,
    userId,
    targetType,
    targetId,
    status: "Applied",
    coverNote,
    createdAt: new Date().toISOString(),
  };
  applications.unshift(entry);
  return entry;
}

export function listApplicationsForUser(userId: string) {
  return applications.filter((a) => a.userId === userId);
}
