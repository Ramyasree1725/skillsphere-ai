import { FormEvent, useState } from "react";
import { GlassCard } from "@/components/common/GlassCard";
import { StatusBadge } from "@/components/common/StatusBadge";
import { analyzeCareerGuide, CareerGuideResponse } from "@/services/aiService";

export function AiCareerGuidePage() {
  const [targetRole, setTargetRole] = useState("MERN Stack Developer");
  const [skillsInput, setSkillsInput] = useState("HTML, CSS, JavaScript, React");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CareerGuideResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const currentSkills = skillsInput
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const data = await analyzeCareerGuide({ targetRole, currentSkills });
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
          <StatusBadge label="Module 3" variant="blue" />
          <StatusBadge label="AI Career Guide" variant="violet" />
        </div>
        <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
          AI Career & Skill Gap Analyzer
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Compare your current skills against industry role requirements and get a personalized roadmap.
        </p>
      </div>

      <GlassCard>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Target Role
              </label>
              <select
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
              >
                <option value="MERN Stack Developer">MERN Stack Developer</option>
                <option value="AI / ML Engineer">AI / ML Engineer</option>
                <option value="Data Scientist">Data Scientist</option>
                <option value="Java Full Stack Developer">Java Full Stack Developer</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Current Skills (comma-separated)
              </label>
              <input
                type="text"
                value={skillsInput}
                onChange={(e) => setSkillsInput(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="neon-gradient-btn rounded-xl px-5 py-2.5 text-sm font-semibold disabled:opacity-60"
          >
            {loading ? "Analyzing..." : "Analyze Skill Gap"}
          </button>
        </form>

        {error && <p className="mt-4 text-sm text-amber-300">{error}</p>}

        {result && (
          <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-lg font-semibold text-white">
                Readiness for {result.target_role}: {result.readiness_percent}%
              </div>
              <StatusBadge label={`Engine: ${result.engine}`} variant="emerald" />
            </div>

            <div>
              <div className="mb-2 text-xs font-semibold uppercase text-slate-400">
                Matched Skills
              </div>
              <div className="flex flex-wrap gap-2">
                {result.matched_skills.map((skill) => (
                  <StatusBadge key={skill} label={`✓ ${skill}`} variant="emerald" />
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-semibold uppercase text-slate-400">
                Skill Gaps
              </div>
              <div className="flex flex-wrap gap-2">
                {result.skill_gaps.map((skill) => (
                  <StatusBadge key={skill} label={`+ ${skill}`} variant="blue" />
                ))}
              </div>
            </div>

            <p className="text-sm text-blue-200">{result.recommended_next_step}</p>
            {result.ai_roadmap && (
              <div className="whitespace-pre-wrap rounded-xl border border-white/10 bg-[#06091A] p-4 text-xs text-slate-300">
                {result.ai_roadmap}
              </div>
            )}
          </div>
        )}
      </GlassCard>
    </div>
  );
}
