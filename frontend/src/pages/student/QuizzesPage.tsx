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

export function QuizzesPage() {
  const [topic, setTopic] = useState("TypeScript");
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<QuizGradeResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchQuestions(topic)
      .then((list) => {
        setQuestions(list);
        setResult(null);
      })
      .catch(() => setError("Start backend on port 5000 to load topic quizzes."));
  }, [topic]);

  return (
    <div className="space-y-6">
      <PageHeader
        moduleNumber={13}
        badge="Quiz Center"
        title="Topic-Wise Quizzes & Explanations"
        description="Practice timed topic quizzes with instant scoring and detailed explanations."
      />
      {error && <ErrorBanner message={error} />}

      <div className="flex flex-wrap gap-2">
        {["TypeScript", "React", "Node.js", "MongoDB"].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTopic(t)}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold ${
              topic === t
                ? "bg-violet-600/40 text-white ring-1 ring-violet-500/50"
                : "border border-white/10 bg-white/5 text-slate-300"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {questions.map((q) => (
        <GlassCard key={q.id} className="space-y-3">
          <div className="text-sm font-semibold text-white">{q.prompt}</div>
          <div className="grid gap-2 sm:grid-cols-2">
            {q.options.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => setAnswers((p) => ({ ...p, [q.id]: idx }))}
                className={`rounded-xl border px-3 py-2 text-left text-xs ${
                  answers[q.id] === idx
                    ? "border-blue-500 bg-blue-500/20 text-white"
                    : "border-white/10 bg-[#06091A] text-slate-300"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </GlassCard>
      ))}

      {questions.length > 0 && (
        <button
          type="button"
          onClick={async () => {
            const res = await submitAssessment(topic, answers);
            setResult(res);
          }}
          className="neon-gradient-btn rounded-xl px-5 py-2.5 text-sm font-semibold"
        >
          Check Answers
        </button>
      )}

      {result && (
        <GlassCard className="space-y-2 border-emerald-500/30">
          <div className="font-bold text-emerald-300">
            Result: {result.score}/{result.totalQuestions} ({result.percentage}%)
          </div>
          {result.explanations.map((e) => (
            <div key={e.questionId} className="text-xs text-slate-300">
              {e.correct ? "✓" : "✕"} {e.explanation}
            </div>
          ))}
        </GlassCard>
      )}
    </div>
  );
}
