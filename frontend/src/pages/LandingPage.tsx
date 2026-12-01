import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  Briefcase,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  Shield,
  Users,
} from "lucide-react";
import { GlassCard } from "@/components/common/GlassCard";
import { StatusBadge } from "@/components/common/StatusBadge";
import { SKILLSPHERE_MODULES } from "@/modules/moduleRegistry";
import { fetchPlatformHealth, PlatformHealth } from "@/services/api";

export function LandingPage() {
  const [health, setHealth] = useState<PlatformHealth | null>(null);

  useEffect(() => {
    fetchPlatformHealth()
      .then(setHealth)
      .catch(() => setHealth(null));
  }, []);

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 sm:pt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <StatusBadge
              label="MERN + TypeScript + Python FastAPI • Dark Neon Edition"
              variant="violet"
            />
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              Learn Skills. Build Projects.{" "}
              <span className="neon-text">Shape Your Future.</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              SkillSphere AI is a complete AI-powered Learning, Skill Development
              & Career Management Ecosystem uniting Students, Trainers,
              Recruiters, and Admins across 20 integrated modules.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/student/dashboard"
                className="neon-gradient-btn inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold"
              >
                Explore Student Portal
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/register"
                className="rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-blue-400/50 hover:bg-white/10"
              >
                Create Account
              </Link>
            </div>

            {health && (
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Backend Connected ({health.modulesRegistered} Modules • AI:{" "}
                {health.aiServiceStatus})
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Major Modules", value: "20", icon: Layers },
              { label: "User Portals", value: "4 Roles", icon: Users },
              { label: "AI Engines", value: "FastAPI", icon: Bot },
              { label: "Sandbox Execution", value: "Isolated", icon: Code2 },
            ].map((stat) => (
              <GlassCard key={stat.label} hoverGlow className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-600/20 text-blue-400 ring-1 ring-white/10">
                  <stat.icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-slate-400">{stat.label}</div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Role Portals */}
      <section id="roles" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            4 Role-Based Portals
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Dedicated workspaces tailored for every participant in the SkillSphere ecosystem.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              role: "Student",
              path: "/student/dashboard",
              icon: GraduationCap,
              desc: "Courses, coding playground, AI code review, projects, resume, portfolio, mock interviews, and jobs.",
            },
            {
              role: "Trainer / Mentor",
              path: "/trainer/dashboard",
              icon: Cpu,
              desc: "Author courses, upload video lessons, evaluate student projects, and track cohort analytics.",
            },
            {
              role: "Recruiter",
              path: "/recruiter/dashboard",
              icon: Briefcase,
              desc: "Publish job & internship openings, review applications, and inspect verified student portfolios.",
            },
            {
              role: "Admin",
              path: "/admin/dashboard",
              icon: Shield,
              desc: "Manage users, trainers, courses, certificates, content moderation, analytics, and audit logs.",
            },
          ].map((item) => (
            <Link key={item.role} to={item.path} className="group">
              <GlassCard hoverGlow className="h-full">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300 ring-1 ring-violet-500/30">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white group-hover:text-blue-300">
                  {item.role}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </GlassCard>
            </Link>
          ))}
        </div>
      </section>

      {/* All 20 Modules */}
      <section id="modules" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Complete 20-Module Architecture
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Every module is registered in the frontend router and backed by dedicated API routes.
            </p>
          </div>
          <StatusBadge label="Scope: All 20 Modules" variant="blue" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLSPHERE_MODULES.map((mod) => (
            <Link key={mod.id} to={mod.path} className="group">
              <GlassCard hoverGlow className="flex h-full flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-blue-400">
                      Module {mod.id}
                    </span>
                    <StatusBadge label={mod.category} variant="slate" />
                  </div>
                  <h3 className="mt-3 font-semibold text-white group-hover:text-violet-300">
                    {mod.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {mod.description}
                  </p>
                </div>
                <div className="mt-4 text-[11px] font-mono text-slate-500">
                  {mod.apiEndpoint}
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </section>

      {/* AI Architecture Flow */}
      <section id="architecture" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <GlassCard className="border-violet-500/20 bg-gradient-to-br from-[#0D1229] via-[#131033] to-[#0D1229]">
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            AI Service Request Flow
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            React TypeScript Client → Express TypeScript API (JWT & Zod Validation) → FastAPI AI Microservice → Structured Insights
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-5">
            {[
              "1. React + TS UI",
              "2. Express + TS Gateway",
              "3. Auth & Validation",
              "4. Python FastAPI AI",
              "5. Structured Result",
            ].map((step) => (
              <div
                key={step}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center text-xs font-medium text-blue-200"
              >
                {step}
              </div>
            ))}
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
