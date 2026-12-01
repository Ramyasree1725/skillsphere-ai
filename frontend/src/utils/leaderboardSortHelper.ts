export interface LeaderboardRow {
  userId: string;
  percentage: number;
}

export function sortLeaderboardDesc<T extends LeaderboardRow>(rows: T[]): T[] {
  return [...rows].sort((a, b) => b.percentage - a.percentage);
}
