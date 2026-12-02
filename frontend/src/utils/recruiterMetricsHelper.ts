export function calculateShortlistRate(shortlisted: number, totalApplicants: number): number {
  if (totalApplicants <= 0) return 0;
  return Math.round((shortlisted / totalApplicants) * 100);
}
