export interface LearningAnalyticsSummary {
  streakDays: number;
  weeklyHours: { day: string; hours: number }[];
  skillBreakdown: { skill: string; score: number }[];
  monthlyGoalHours: number;
  completedGoalHours: number;
}

export function getAnalyticsOverview(): LearningAnalyticsSummary {
  return {
    streakDays: 9,
    weeklyHours: [
      { day: "Mon", hours: 2.0 },
      { day: "Tue", hours: 1.5 },
      { day: "Wed", hours: 2.5 },
      { day: "Thu", hours: 3.0 },
      { day: "Fri", hours: 1.8 },
      { day: "Sat", hours: 3.5 },
      { day: "Sun", hours: 2.2 },
    ],
    skillBreakdown: [
      { skill: "TypeScript", score: 85 },
      { skill: "React", score: 88 },
      { skill: "Node.js & Express", score: 78 },
      { skill: "MongoDB", score: 74 },
      { skill: "Python FastAPI", score: 70 },
    ],
    monthlyGoalHours: 60,
    completedGoalHours: 42,
  };
}
