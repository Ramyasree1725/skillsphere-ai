import { FormEvent, useState } from "react";
import { GlassCard } from "@/components/common/GlassCard";
import { StatusBadge } from "@/components/common/StatusBadge";
import { enhanceResumeBullets, ResumeEnhanceResponse } from "@/services/aiService";

export function AiResumePage() {
  const [title, setTitle] = useState("SkillSphere AI Learning Platform");
  const [rawDescription, setRawDescription] = useState(
    "Built a full stack MERN platform with React dashboards and quizzes."
  );
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ResumeEnhanceResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = await enhanceResumeBullets({ title, rawDescription });
      setResult(data);
    } catch {
      setError("Could not reach backend API. Make sure backend is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <StatusBadge label="Module 10" variant="blue" />
          <StatusBadge label="Resume Builder AI" variant="violet" />
        </div>
        <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
          AI Resume Bullet Enhancer
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Transform rough project notes into ATS-friendly resume bullet points.
        </p>
      </div>

      <GlassCard>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Project / Experience Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Rough Description
            </label>
            <textarea
              rows={4}
              required
              value={rawDescription}
              onChange={(e) => setRawDescription(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#06091A] p-3.5 text-sm text-white outline-none focus:border-violet-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="neon-gradient-btn rounded-xl px-5 py-2.5 text-sm font-semibold disabled:opacity-60"
          >
            {loading ? "Enhancing..." : "Generate ATS Bullets"}
          </button>
        </form>

        {error && <p className="mt-4 text-sm text-amber-300">{error}</p>}

        {result && (
          <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-white">
                Suggested Bullets for {result.title}
              </span>
              <StatusBadge label={`Engine: ${result.engine}`} variant="emerald" />
            </div>
            <ul className="list-disc space-y-2 pl-5 text-sm text-slate-300">
              {result.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        )}
      </GlassCard>
    </div>
  );
}
