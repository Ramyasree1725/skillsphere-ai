import { FormEvent, useState } from "react";
import { GlassCard } from "@/components/common/GlassCard";
import { StatusBadge } from "@/components/common/StatusBadge";
import {
  evaluateInterviewAnswer,
  InterviewFeedbackResponse,
} from "@/services/aiService";

export function AiInterviewPage() {
  const [question, setQuestion] = useState(
    "Explain how JWT authentication works and how you keep it secure."
  );
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<InterviewFeedbackResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = await evaluateInterviewAnswer({ question, answer });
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
          <StatusBadge label="Module 12" variant="blue" />
          <StatusBadge label="Interview Preparation" variant="violet" />
        </div>
        <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
          AI Mock Interview Coach
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Practice technical and HR answers with instant scoring and STAR feedback.
        </p>
      </div>

      <GlassCard>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Interview Question
            </label>
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Your Answer
            </label>
            <textarea
              rows={5}
              required
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Write your response using Situation, Task, Action, Result..."
              className="w-full rounded-xl border border-white/10 bg-[#06091A] p-3.5 text-sm text-white outline-none focus:border-violet-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="neon-gradient-btn rounded-xl px-5 py-2.5 text-sm font-semibold disabled:opacity-60"
          >
            {loading ? "Evaluating..." : "Evaluate Answer"}
          </button>
        </form>

        {error && <p className="mt-4 text-sm text-amber-300">{error}</p>}

        {result && (
          <div className="mt-6 space-y-2 border-t border-white/10 pt-5">
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-emerald-300">
                Score: {result.score}/10
              </span>
              <StatusBadge label={`Engine: ${result.engine}`} variant="emerald" />
            </div>
            <p className="whitespace-pre-wrap text-sm text-slate-300">
              {result.feedback}
            </p>
          </div>
        )}
      </GlassCard>
    </div>
  );
}
