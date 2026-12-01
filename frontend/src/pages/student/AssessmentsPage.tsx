import { useEffect, useState } from "react";
import { GlassCard } from "@/components/common/GlassCard";
import { PageHeader } from "@/components/common/PageHeader";
import { ErrorBanner } from "@/components/common/ErrorBanner";
import {
  fetchQuestions,
  QuestionItem,
  QuizGradeResult,
  submitAssessment,
} from "@/services/assessmentService";

export function AssessmentsPage() {
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<QuizGradeResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchQuestions()
      .then(setQuestions)
      .catch(() => setError("Start backend on port 5000 to load assessment questions."));
  }, []);

  const handleSubmit = async () => {
    try {
      const res = await submitAssessment("General", answers);
      setResult(res);
    } catch {
      setError("Could not submit assessment while backend is offline.");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        moduleNumber={4}
        badge="Skill Assessment"
        title="Initial & Technical Skill Assessment"
        description="Evaluate your current proficiency across TypeScript, React, Node.js, and MongoDB."
      />
      {error && <ErrorBanner message={error} />}

      <div className="space-y-4">
        {questions.map((q, idx) => (
          <GlassCard key={q.id} className="space-y-3">
            <div className="text-sm font-semibold text-white">
              {idx + 1}. {q.prompt}
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {q.options.map((opt, optIdx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                  className={`rounded-xl border px-3.5 py-2 text-left text-xs transition ${
                    answers[q.id] === optIdx
                      ? "border-violet-500 bg-violet-500/20 text-white"
                      : "border-white/10 bg-[#06091A] text-slate-300 hover:border-white/25"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>

      {questions.length > 0 && (
        <button
          type="button"
          onClick={handleSubmit}
          className="neon-gradient-btn rounded-xl px-6 py-2.5 text-sm font-semibold"
        >
          Submit Assessment
        </button>
      )}

      {result && (
        <GlassCard className="border-emerald-500/30">
          <div className="text-lg font-bold text-emerald-300">
            Score: {result.score}/{result.totalQuestions} ({result.percentage}%) • Level:{" "}
            {result.skillLevel}
          </div>
        </GlassCard>
      )}
    </div>
  );
}
