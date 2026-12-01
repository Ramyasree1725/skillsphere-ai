import { FormEvent, useState } from "react";
import { GlassCard } from "@/components/common/GlassCard";
import { StatusBadge } from "@/components/common/StatusBadge";
import { CodeReviewResponse, reviewCodeSnippet } from "@/services/aiService";

export function AiCodeReviewPage() {
  const [language, setLanguage] = useState("JavaScript");
  const [code, setCode] = useState(
    `function hasDuplicate(nums) {\n  for (let i = 0; i < nums.length; i++) {\n    for (let j = i + 1; j < nums.length; j++) {\n      if (nums[i] === nums[j]) return true;\n    }\n  }\n  return false;\n}`
  );
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CodeReviewResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = await reviewCodeSnippet({ language, code });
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
          <StatusBadge label="Module 8" variant="blue" />
          <StatusBadge label="AI Code Review" variant="violet" />
        </div>
        <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
          AI Code Reviewer
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Analyze complexity, security, readability, and best practices in simple language.
        </p>
      </div>

      <GlassCard>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full max-w-xs rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            >
              <option value="JavaScript">JavaScript / TypeScript</option>
              <option value="Python">Python</option>
              <option value="Java">Java</option>
              <option value="C">C</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Code Snippet
            </label>
            <textarea
              rows={8}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#06091A] p-3.5 font-mono text-xs text-slate-100 outline-none focus:border-violet-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="neon-gradient-btn rounded-xl px-5 py-2.5 text-sm font-semibold disabled:opacity-60"
          >
            {loading ? "Reviewing..." : "Run AI Code Review"}
          </button>
        </form>

        {error && <p className="mt-4 text-sm text-amber-300">{error}</p>}

        {result && (
          <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-white">
                {result.language} ({result.line_count} lines)
              </span>
              <StatusBadge label={`Engine: ${result.engine}`} variant="emerald" />
            </div>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-300">
              {result.suggestions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {result.ai_explanation && (
              <div className="whitespace-pre-wrap rounded-xl border border-white/10 bg-[#06091A] p-4 text-xs text-slate-300">
                {result.ai_explanation}
              </div>
            )}
          </div>
        )}
      </GlassCard>
    </div>
  );
}
