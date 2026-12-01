import { FormEvent, useEffect, useState } from "react";
import { GlassCard } from "@/components/common/GlassCard";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import {
  fetchPortfolio,
  PortfolioItem,
  savePortfolio,
} from "@/services/careerToolsService";

export function PortfolioPage() {
  const [form, setForm] = useState<PortfolioItem>({
    username: "ramyasree",
    headline: "Full-Stack MERN & Python AI Developer",
    about: "Building scalable web and AI applications.",
    skills: ["TypeScript", "React", "Node.js", "MongoDB", "FastAPI"],
    featuredProjects: ["SkillSphere AI"],
    githubUrl: "https://github.com/Ramyasree1725",
    linkedinUrl: "https://linkedin.com",
  });
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchPortfolio().then(setForm).catch(() => {});
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const updated = await savePortfolio(form);
      setForm(updated);
      setSavedMsg(`Published at /api/portfolios/public/${updated.username}`);
    } catch {
      setSavedMsg("Preview saved locally (start backend to persist).");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        moduleNumber={11}
        badge="Portfolio Builder"
        title="Developer Portfolio Showcase"
        description="Customize your public Dark Neon portfolio with projects, GitHub, and skills."
      />
      <GlassCard>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-slate-300">Public Username</label>
              <input
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-300">Headline</label>
              <input
                value={form.headline}
                onChange={(e) => setForm({ ...form, headline: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3 py-2 text-sm text-white"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs text-slate-300">About</label>
            <textarea
              rows={3}
              value={form.about}
              onChange={(e) => setForm({ ...form, about: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#06091A] p-3 text-sm text-white"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {form.skills.map((s) => (
              <StatusBadge key={s} label={s} variant="violet" />
            ))}
          </div>
          <button type="submit" className="neon-gradient-btn rounded-xl px-5 py-2.5 text-sm font-semibold">
            Save & Publish Portfolio
          </button>
          {savedMsg && <p className="text-xs text-emerald-300">{savedMsg}</p>}
        </form>
      </GlassCard>
    </div>
  );
}
