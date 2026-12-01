import { apiClient } from "./api";

export interface AnalyticsOverview {
  streakDays: number;
  weeklyHours: { day: string; hours: number }[];
  skillBreakdown: { skill: string; score: number }[];
  monthlyGoalHours: number;
  completedGoalHours: number;
}

export interface AuditLogItem {
  id: string;
  actorRole: string;
  action: string;
  target: string;
  details: string;
  createdAt: string;
}

export async function fetchAnalytics(): Promise<AnalyticsOverview> {
  const { data } = await apiClient.get<{
    success: boolean;
    analytics: AnalyticsOverview;
  }>("/analytics");
  return data.analytics;
}

export async function fetchAdminAuditLogs(): Promise<AuditLogItem[]> {
  const { data } = await apiClient.get<{ success: boolean; logs: AuditLogItem[] }>(
    "/admin/audit-logs"
  );
  return data.logs;
}
