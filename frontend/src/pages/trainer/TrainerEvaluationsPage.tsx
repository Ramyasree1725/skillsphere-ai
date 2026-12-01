import { useState } from "react";
import { GlassCard } from "@/components/common/GlassCard";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";

export function TrainerEvaluationsPage() {
  const [feedback, setFeedback] = useState("Clean modular TypeScript structure and good test coverage!");
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        moduleNumber={9}
        badge="Mentor Review"
        title="Project & Assignment Evaluation"
        description="Review student GitHub submissions and publish structured mentor feedback."
      />
      <GlassCard className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-white">Real-Time Weather Dashboard — Ramya Sri</span>
          <StatusBadge label="Pending Review" variant="blue" />
        </div>
        <textarea
          rows={3}
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#06091A] p-3 text-sm text-white"
        />
        <button
          type="button"
          onClick={() => setSaved(true)}
          className="neon-gradient-btn rounded-xl px-4 py-2 text-xs font-semibold"
        >
          Approve & Send Feedback
        </button>
        {saved && <p className="text-xs text-emerald-300">Evaluation recorded!</p>}
      </GlassCard>
    </div>
  );
}
