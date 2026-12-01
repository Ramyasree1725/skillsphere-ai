import { useEffect, useState } from "react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { GlassCard } from "@/components/common/GlassCard";
import { PageHeader } from "@/components/common/PageHeader";
import { StatTile } from "@/components/common/StatTile";
import { ProgressBar } from "@/components/common/ProgressBar";
import {
  AnalyticsOverview,
  fetchAnalytics,
} from "@/services/adminAnalyticsService";

const FALLBACK_ANALYTICS: AnalyticsOverview = {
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
    { skill: "Node.js", score: 78 },
  ],
  monthlyGoalHours: 60,
  completedGoalHours: 42,
};

export function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsOverview>(FALLBACK_ANALYTICS);

  useEffect(() => {
    fetchAnalytics().then(setData).catch(() => {});
  }, []);

  const goalPct = Math.round((data.completedGoalHours / data.monthlyGoalHours) * 100);

  return (
    <div className="space-y-6">
      <PageHeader
        moduleNumber={14}
        badge="Progress & Analytics"
        title="Learning Analytics & Goal Tracking"
        description="Visualize weekly study hours, coding streaks, and skill mastery."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile label="Active Streak" value={`${data.streakDays} Days`} />
        <StatTile label="Monthly Goal" value={`${data.completedGoalHours} / ${data.monthlyGoalHours} hrs`} />
        <StatTile label="Goal Progress" value={`${goalPct}%`} />
      </div>

      <GlassCard className="space-y-3">
        <div className="text-sm font-semibold text-white">Weekly Learning Hours</div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.weeklyHours}>
              <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip />
              <Bar dataKey="hours" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      <GlassCard className="space-y-3">
        <div className="text-sm font-semibold text-white">Skill Proficiency</div>
        {data.skillBreakdown.map((item) => (
          <div key={item.skill} className="space-y-1">
            <div className="flex justify-between text-xs text-slate-300">
              <span>{item.skill}</span>
              <span>{item.score}%</span>
            </div>
            <ProgressBar percent={item.score} />
          </div>
        ))}
      </GlassCard>
    </div>
  );
}
