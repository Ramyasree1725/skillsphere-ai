import { useEffect, useState } from "react";
import { GlassCard } from "@/components/common/GlassCard";
import { PageHeader } from "@/components/common/PageHeader";
import { SearchInput } from "@/components/common/SearchInput";
import { StatusBadge } from "@/components/common/StatusBadge";
import { applyJob, fetchJobs, JobItem } from "@/services/opportunityService";

export function JobsPage() {
  const [query, setQuery] = useState("");
  const [jobs, setJobs] = useState<JobItem[]>([]);
  const [appliedMsg, setAppliedMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchJobs(query).then(setJobs).catch(() => {});
  }, [query]);

  return (
    <div className="space-y-6">
      <PageHeader
        moduleNumber={16}
        badge="Job Portal"
        title="Explore Tech Jobs"
        description="Search full-time opportunities matched to your SkillSphere AI profile."
      />
      <SearchInput
        value={query}
        onChange={setQuery}
        placeholder="Search by role, company, or skill (e.g., React, FastAPI)..."
      />
      {appliedMsg && (
        <GlassCard className="border-emerald-500/30 text-sm text-emerald-300">
          {appliedMsg}
        </GlassCard>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {jobs.map((job) => (
          <GlassCard key={job.id} className="space-y-3">
            <div className="flex items-center justify-between">
              <StatusBadge label={job.category} variant="blue" />
              <span className="text-xs text-emerald-300">{job.salaryRange}</span>
            </div>
            <h2 className="text-lg font-bold text-white">{job.title}</h2>
            <p className="text-xs text-slate-400">
              {job.company} • {job.location}
            </p>
            <p className="text-sm text-slate-300">{job.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {job.skillsRequired.map((s) => (
                <StatusBadge key={s} label={s} variant="slate" />
              ))}
            </div>
            <button
              type="button"
              onClick={async () => {
                await applyJob(job.id, "Applying via SkillSphere AI profile.");
                setAppliedMsg(`Applied to ${job.title} at ${job.company}!`);
              }}
              className="neon-gradient-btn rounded-xl px-4 py-2 text-xs font-semibold"
            >
              Apply Now
            </button>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
