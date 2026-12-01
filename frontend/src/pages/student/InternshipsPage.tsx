import { useEffect, useState } from "react";
import { GlassCard } from "@/components/common/GlassCard";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import {
  applyInternship,
  fetchInternships,
  InternshipItem,
} from "@/services/opportunityService";

export function InternshipsPage() {
  const [mode, setMode] = useState("");
  const [internships, setInternships] = useState<InternshipItem[]>([]);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchInternships(mode || undefined).then(setInternships).catch(() => {});
  }, [mode]);

  return (
    <div className="space-y-6">
      <PageHeader
        moduleNumber={17}
        badge="Internship Portal"
        title="Internships & Industry Training"
        description="Filter remote, hybrid, and onsite internships by duration and required skills."
      />

      <div className="flex gap-2">
        {["", "Remote", "Hybrid", "Onsite"].map((m) => (
          <button
            key={m || "All"}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold ${
              mode === m
                ? "bg-violet-600/40 text-white ring-1 ring-violet-500/50"
                : "border border-white/10 bg-white/5 text-slate-300"
            }`}
          >
            {m || "All Modes"}
          </button>
        ))}
      </div>

      {msg && (
        <GlassCard className="border-emerald-500/30 text-sm text-emerald-300">
          {msg}
        </GlassCard>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {internships.map((item) => (
          <GlassCard key={item.id} className="space-y-3">
            <div className="flex items-center justify-between">
              <StatusBadge label={item.mode} variant="violet" />
              <span className="text-xs text-blue-300">{item.durationWeeks} weeks</span>
            </div>
            <h2 className="text-lg font-bold text-white">{item.title}</h2>
            <p className="text-xs text-slate-400">
              {item.organization} • {item.stipend}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {item.skillsRequired.map((s) => (
                <StatusBadge key={s} label={s} variant="slate" />
              ))}
            </div>
            <button
              type="button"
              onClick={async () => {
                await applyInternship(item.id);
                setMsg(`Applied to ${item.title} at ${item.organization}!`);
              }}
              className="neon-gradient-btn rounded-xl px-4 py-2 text-xs font-semibold"
            >
              Apply for Internship
            </button>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
