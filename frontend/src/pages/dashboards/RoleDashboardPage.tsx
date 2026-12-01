import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { GlassCard } from "@/components/common/GlassCard";
import { StatusBadge } from "@/components/common/StatusBadge";
import { fetchDashboardOverview } from "@/services/authService";
import { UserRole } from "@/types";

interface RoleDashboardConfig {
  title: string;
  subtitle: string;
  defaultStats: { label: string; value: string }[];
  quickLinks: { label: string; to: string }[];
}

const DASHBOARD_CONFIGS: Record<UserRole, RoleDashboardConfig> = {
  student: {
    title: "Student Dashboard",
    subtitle: "Track enrolled courses, coding practice, AI career guidance, and interview readiness.",
    defaultStats: [
      { label: "Enrolled Courses", value: "4" },
      { label: "Learning Hours", value: "28.5 hrs" },
      { label: "Coding Problems Solved", value: "19" },
      { label: "Average Quiz Score", value: "84%" },
    ],
    quickLinks: [
      { label: "AI Career Guide", to: "/student/career-guide" },
      { label: "AI Code Review", to: "/student/code-review" },
      { label: "Mock Interviews", to: "/student/interviews" },
      { label: "Resume Builder", to: "/student/resume" },
    ],
  },
  trainer: {
    title: "Trainer / Mentor Dashboard",
    subtitle: "Publish courses, upload lessons, review student projects, and monitor cohort growth.",
    defaultStats: [
      { label: "Published Courses", value: "6" },
      { label: "Active Students", value: "142" },
      { label: "Pending Project Reviews", value: "11" },
      { label: "Average Rating", value: "4.8 / 5" },
    ],
    quickLinks: [
      { label: "Course Management", to: "/trainer/courses" },
      { label: "Lesson Management", to: "/trainer/lessons" },
      { label: "Assignment Review", to: "/trainer/assignments" },
      { label: "Student Analytics", to: "/trainer/progress" },
    ],
  },
  recruiter: {
    title: "Recruiter Dashboard",
    subtitle: "Manage job and internship postings, filter candidates, and inspect verified portfolios.",
    defaultStats: [
      { label: "Active Job Listings", value: "5" },
      { label: "Active Internships", value: "3" },
      { label: "Total Applications", value: "68" },
      { label: "Shortlisted Candidates", value: "14" },
    ],
    quickLinks: [
      { label: "Create Job", to: "/recruiter/jobs/new" },
      { label: "Create Internship", to: "/recruiter/internships/new" },
      { label: "Review Applications", to: "/recruiter/applications" },
      { label: "Candidate Profiles", to: "/recruiter/candidates" },
    ],
  },
  admin: {
    title: "Admin Control Center",
    subtitle: "Oversee platform users, course approvals, job moderation, certificates, and audit logs.",
    defaultStats: [
      { label: "Registered Users", value: "1,280" },
      { label: "Active Courses", value: "42" },
      { label: "Open Moderation Reports", value: "3" },
      { label: "Verified Certificates", value: "315" },
    ],
    quickLinks: [
      { label: "User Management", to: "/admin/users" },
      { label: "Course & Certificates", to: "/admin/courses" },
      { label: "Job Moderation", to: "/admin/jobs" },
      { label: "Reports & Audit Logs", to: "/admin/reports" },
    ],
  },
};

export function RoleDashboardPage({ role }: { role: UserRole }) {
  const cfg = DASHBOARD_CONFIGS[role];
  const [liveSynced, setLiveSynced] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("skillsphere_token");
    if (!token || token === "preview-token") {
      setLiveSynced(false);
      return;
    }
    fetchDashboardOverview()
      .then(() => setLiveSynced(true))
      .catch(() => setLiveSynced(false));
  }, [role]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <StatusBadge label={`${role.toUpperCase()} PORTAL`} variant="violet" />
            <StatusBadge
              label={liveSynced ? "Live API Connected" : "Phase 2 Preview Metrics"}
              variant={liveSynced ? "emerald" : "blue"}
            />
          </div>
          <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
            {cfg.title}
          </h1>
          <p className="mt-1 text-sm text-slate-400">{cfg.subtitle}</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cfg.defaultStats.map((stat) => (
          <GlassCard key={stat.label} hoverGlow>
            <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
              {stat.label}
            </div>
            <div className="mt-2 text-2xl font-extrabold text-white">
              {stat.value}
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard>
        <h2 className="text-lg font-semibold text-white">Quick Actions</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {cfg.quickLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-violet-500/50 hover:bg-violet-500/15 hover:text-white"
            >
              {link.label} →
            </Link>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
