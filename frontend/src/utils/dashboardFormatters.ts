export function formatLearningHours(hours: number): string {
  return `${hours.toFixed(1)} hrs`;
}

export function calculateGoalPercent(completed: number, target: number): number {
  if (target <= 0) return 0;
  return Math.min(100, Math.round((completed / target) * 100));
}

export function formatStreakLabel(days: number): string {
  return days === 1 ? "1 Day Streak" : `${days} Days Streak`;
}
