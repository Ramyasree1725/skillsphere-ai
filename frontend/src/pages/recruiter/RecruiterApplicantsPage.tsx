import { GlassCard } from "@/components/common/GlassCard";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";

export function RecruiterApplicantsPage() {
  const candidates = [
    { name: "Ramya Sri", role: "MERN + AI Developer", match: "94%", status: "Shortlisted" },
    { name: "Arjun Verma", role: "Python FastAPI Engineer", match: "89%", status: "Interview" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        moduleNumber={16}
        badge="Candidate Pipeline"
        title="Applicants & Verified Portfolios"
        description="Review student applications, coding scores, and SkillSphere AI portfolios."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {candidates.map((c) => (
          <GlassCard key={c.name} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-white">{c.name}</span>
              <StatusBadge label={c.status} variant="emerald" />
            </div>
            <p className="text-xs text-slate-400">
              {c.role} • Skill Match: {c.match}
            </p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
