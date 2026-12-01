import { Link, NavLink, Outlet } from "react-router-dom";
import { Menu, Sparkles, ShieldCheck } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { toggleSidebar } from "@/store/slices/uiSlice";
import { SKILLSPHERE_MODULES } from "@/modules/moduleRegistry";
import { UserRole } from "@/types";

interface DashboardLayoutProps {
  role: UserRole;
}

const ROLE_QUICK_LINKS: Record<UserRole, { label: string; to: string }[]> = {
  student: SKILLSPHERE_MODULES.filter((m) => m.roles.includes("student")).map(
    (m) => ({ label: `${m.id}. ${m.title}`, to: m.path })
  ),
  trainer: [
    { label: "Trainer Dashboard", to: "/trainer/dashboard" },
    { label: "Course Management", to: "/trainer/courses" },
    { label: "Lesson Management", to: "/trainer/lessons" },
    { label: "Assignment Review", to: "/trainer/assignments" },
    { label: "Student Progress", to: "/trainer/progress" },
  ],
  recruiter: [
    { label: "Recruiter Dashboard", to: "/recruiter/dashboard" },
    { label: "Create Job", to: "/recruiter/jobs/new" },
    { label: "Create Internship", to: "/recruiter/internships/new" },
    { label: "Applications", to: "/recruiter/applications" },
    { label: "Candidate Profiles", to: "/recruiter/candidates" },
  ],
  admin: [
    { label: "Admin Dashboard", to: "/admin/dashboard" },
    { label: "User Management", to: "/admin/users" },
    { label: "Course Moderation", to: "/admin/courses" },
    { label: "Job & Internship Moderation", to: "/admin/jobs" },
    { label: "Reports & Audit Logs", to: "/admin/reports" },
  ],
};

export function DashboardLayout({ role }: DashboardLayoutProps) {
  const dispatch = useDispatch();
  const sidebarOpen = useSelector((state: RootState) => state.ui.sidebarOpen);
  const links = ROLE_QUICK_LINKS[role];

  return (
    <div className="flex min-h-screen bg-[#06091A] text-slate-100">
      <aside
        className={`${
          sidebarOpen ? "w-72" : "w-0 overflow-hidden border-r-0"
        } shrink-0 border-r border-white/10 bg-[#0A0F24]/95 transition-all duration-200`}
      >
        <div className="flex h-16 items-center gap-2.5 border-b border-white/10 px-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-violet-600">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <Link to="/" className="font-bold tracking-tight text-white">
            SkillSphere <span className="neon-text">AI</span>
          </Link>
        </div>

        <div className="p-4">
          <div className="mb-3 flex items-center justify-between px-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <span>{role} Portal</span>
            <ShieldCheck className="h-3.5 w-3.5 text-violet-400" />
          </div>
          <nav className="max-h-[calc(100vh-8rem)] space-y-1 overflow-y-auto pr-1">
            {links.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `block rounded-xl px-3 py-2 text-sm transition ${
                    isActive
                      ? "bg-gradient-to-r from-blue-600/30 to-violet-600/30 font-medium text-white ring-1 ring-violet-500/40"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-white/10 bg-[#0A0F24]/70 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => dispatch(toggleSidebar())}
              className="rounded-lg border border-white/10 p-2 text-slate-300 hover:bg-white/5 hover:text-white"
              aria-label="Toggle sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-sm font-medium capitalize text-slate-300">
              {role} Workspace
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs">
            {(["student", "trainer", "recruiter", "admin"] as UserRole[]).map(
              (r) => (
                <Link
                  key={r}
                  to={`/${r}/dashboard`}
                  className={`rounded-lg px-2.5 py-1.5 capitalize transition ${
                    r === role
                      ? "bg-violet-600/30 text-violet-200 ring-1 ring-violet-500/40"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {r}
                </Link>
              )
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
