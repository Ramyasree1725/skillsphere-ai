import { useEffect, useState } from "react";
import { GlassCard } from "@/components/common/GlassCard";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { ErrorBanner } from "@/components/common/ErrorBanner";
import {
  fetchProjects,
  ProjectItem,
  submitProjectWork,
} from "@/services/careerToolsService";

export function ProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [repoUrls, setRepoUrls] = useState<Record<string, string>>({});
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProjects()
      .then(setProjects)
      .catch(() => setError("Start backend on port 5000 to load guided projects."));
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        moduleNumber={9}
        badge="Project Builder"
        title="Real-World Guided Projects"
        description="Build portfolio-grade projects with checklists, GitHub repo linking, and mentor feedback."
      />
      {error && <ErrorBanner message={error} />}
      {statusMsg && (
        <GlassCard className="border-emerald-500/30 text-sm text-emerald-300">
          {statusMsg}
        </GlassCard>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((p) => (
          <GlassCard key={p.id} className="space-y-4">
            <div className="flex items-center justify-between">
              <StatusBadge label={p.difficulty} variant="blue" />
            </div>
            <h2 className="text-lg font-bold text-white">{p.title}</h2>
            <p className="text-xs text-slate-400">{p.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {p.stack.map((tech) => (
                <StatusBadge key={tech} label={tech} variant="slate" />
              ))}
            </div>
            <ul className="list-disc space-y-1 pl-4 text-xs text-slate-300">
              {p.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <input
              type="url"
              placeholder="https://github.com/username/repo"
              value={repoUrls[p.id] || ""}
              onChange={(e) => setRepoUrls((prev) => ({ ...prev, [p.id]: e.target.value }))}
              className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3 py-2 text-xs text-white"
            />
            <button
              type="button"
              onClick={async () => {
                await submitProjectWork(p.id, {
                  githubRepoUrl: repoUrls[p.id] || "",
                  completedChecklistItems: p.checklist,
                  submit: true,
                });
                setStatusMsg(`Submitted "${p.title}" for mentor review!`);
              }}
              className="neon-gradient-btn w-full rounded-xl py-2 text-xs font-semibold"
            >
              Submit Project
            </button>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
