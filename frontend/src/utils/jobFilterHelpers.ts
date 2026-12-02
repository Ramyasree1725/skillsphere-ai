import { JobItem } from "@/services/opportunityService";

export function countMatchingSkills(job: JobItem, userSkills: string[]): number {
  const normalized = new Set(userSkills.map((s) => s.trim().toLowerCase()));
  return job.skillsRequired.filter((req) => normalized.has(req.toLowerCase())).length;
}

export function sortJobsBySkillMatch(jobs: JobItem[], userSkills: string[]): JobItem[] {
  return [...jobs].sort(
    (a, b) => countMatchingSkills(b, userSkills) - countMatchingSkills(a, userSkills)
  );
}
