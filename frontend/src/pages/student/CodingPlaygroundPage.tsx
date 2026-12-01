import { useEffect, useState } from "react";
import { GlassCard } from "@/components/common/GlassCard";
import { PageHeader } from "@/components/common/PageHeader";
import { ErrorBanner } from "@/components/common/ErrorBanner";
import {
  CodingProblemItem,
  CodingSubmissionItem,
  fetchCodingProblems,
  fetchCodingSubmissions,
  submitCodingSolution,
} from "@/services/codingService";

export function CodingPlaygroundPage() {
  const [problems, setProblems] = useState<CodingProblemItem[]>([]);
  const [selectedId, setSelectedId] = useState("prob-two-sum");
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("function solve(nums, target) {\n  return [0, 1];\n}");
  const [submissions, setSubmissions] = useState<CodingSubmissionItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCodingProblems()
      .then((list) => {
        setProblems(list);
        if (list[0]) setSelectedId(list[0].id);
      })
      .catch(() => setError("Start backend on port 5000 to use the Coding Playground."));
    fetchCodingSubmissions().then(setSubmissions).catch(() => {});
  }, []);

  const currentProblem = problems.find((p) => p.id === selectedId);

  const handleRun = async () => {
    try {
      const sub = await submitCodingSolution({ problemId: selectedId, language, code });
      setSubmissions((prev) => [sub, ...prev]);
    } catch {
      setError("Failed to submit code to isolated sandbox queue.");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        moduleNumber={7}
        badge="Coding Playground"
        title="Multi-Language Coding Playground"
        description="Practice Python, JavaScript, Java, and C with isolated execution contracts and test cases."
      />
      {error && <ErrorBanner message={error} />}

      <div className="grid gap-6 lg:grid-cols-2">
        <GlassCard className="space-y-4">
          <label className="block text-xs font-medium text-slate-300">Select Challenge</label>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2 text-sm text-white"
          >
            {problems.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title} ({p.difficulty})
              </option>
            ))}
          </select>
          {currentProblem && (
            <div className="space-y-2 text-xs text-slate-300">
              <p>{currentProblem.description}</p>
              <div className="rounded-lg bg-[#06091A] p-3 font-mono text-blue-300">
                Sample Input: {currentProblem.sampleInput}
                <br />
                Expected Output: {currentProblem.sampleOutput}
              </div>
            </div>
          )}
        </GlassCard>

        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#06091A] px-3 py-2 text-xs text-white"
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="c">C</option>
            </select>
            <button
              type="button"
              onClick={handleRun}
              className="neon-gradient-btn rounded-xl px-4 py-2 text-xs font-semibold"
            >
              Submit to Sandbox
            </button>
          </div>
          <textarea
            rows={8}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#06091A] p-3 font-mono text-xs text-slate-100"
          />
          {submissions[0] && (
            <div className="text-xs text-emerald-300">
              Latest Result: {submissions[0].status} ({submissions[0].passedTests}/
              {submissions[0].totalTests} tests) • {submissions[0].executionMode}
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
}
