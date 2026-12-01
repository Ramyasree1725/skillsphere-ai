import { GlassCard } from "@/components/common/GlassCard";
import { StatusBadge } from "@/components/common/StatusBadge";

interface ModulePlaceholderPageProps {
  title: string;
  description: string;
  moduleNumber?: number;
  apiEndpoint?: string;
  phase?: number;
}

export function ModulePlaceholderPage({
  title,
  description,
  moduleNumber,
  apiEndpoint,
  phase = 1,
}: ModulePlaceholderPageProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            {moduleNumber && (
              <StatusBadge label={`Module ${moduleNumber}`} variant="blue" />
            )}
            <StatusBadge label={`Target Phase ${phase}`} variant="violet" />
          </div>
          <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
            {title}
          </h1>
          <p className="mt-1 text-sm text-slate-400">{description}</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <GlassCard>
          <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Foundation Status
          </div>
          <div className="mt-2 text-lg font-semibold text-emerald-300">
            Route & Layout Ready
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Part of the finalized 20-module SkillSphere AI Dark Neon workspace.
          </p>
        </GlassCard>

        <GlassCard>
          <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Backend Endpoint
          </div>
          <div className="mt-2 font-mono text-sm text-blue-300">
            {apiEndpoint || "/api"}
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Registered in Express TypeScript API router.
          </p>
        </GlassCard>

        <GlassCard>
          <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Next Build Milestone
          </div>
          <div className="mt-2 text-lg font-semibold text-violet-300">
            Phase {phase} Implementation
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Connect Mongoose schema, Zod validation, and interactive UI widgets.
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
