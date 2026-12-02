export function projectChecklistPercent(completed: string[], totalItems: string[]): number {
  if (totalItems.length === 0) return 0;
  return Math.round((completed.length / totalItems.length) * 100);
}
