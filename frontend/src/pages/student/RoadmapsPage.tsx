import { useEffect, useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { GlassCard } from "@/components/common/GlassCard";
import { StatusBadge } from "@/components/common/StatusBadge";
import {
  fetchRoadmaps,
  RoadmapItem,
  toggleMilestone,
} from "@/services/learningService";

export function RoadmapsPage() {
  const [roadmaps, setRoadmaps] = useState<RoadmapItem[]>([]);
  const [offlineNote, setOfflineNote] = useState<string | null>(null);

  const load = async () => {
    try {
      const list = await fetchRoadmaps();
      setRoadmaps(list);
      setOfflineNote(null);
    } catch {
      setOfflineNote("Start backend on port 5000 to sync roadmap milestones.");
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <StatusBadge label="Module 5" variant="blue" />
          <StatusBadge label="Personalized Learning Paths" variant="violet" />
        </div>
        <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
          Interactive Learning Roadmaps
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Follow structured beginner-to-advanced paths and check off milestones as you learn.
        </p>
      </div>

      {offlineNote && (
        <GlassCard className="border-amber-500/30 text-sm text-amber-200">
          {offlineNote}
        </GlassCard>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {roadmaps.map((rm) => {
          const total = rm.milestones.length || 1;
          const done = rm.completedMilestoneIds.length;
          const pct = Math.round((done / total) * 100);

          return (
            <GlassCard key={rm.slug} className="space-y-4">
              <div>
                <StatusBadge label={rm.level} variant="violet" />
                <h2 className="mt-2 text-lg font-bold text-white">{rm.title}</h2>
                <p className="mt-1 text-xs text-slate-400">{rm.description}</p>
              </div>

              <div>
                <div className="mb-1 flex justify-between text-xs text-slate-400">
                  <span>Completion</span>
                  <span>{pct}% ({done}/{total})</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-emerald-400"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                {rm.milestones.map((m) => {
                  const isDone = rm.completedMilestoneIds.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={async () => {
                        await toggleMilestone(rm.slug, m.id);
                        await load();
                      }}
                      className="flex w-full items-start gap-2.5 rounded-xl border border-white/10 bg-[#06091A] p-3 text-left transition hover:border-blue-500/40"
                    >
                      {isDone ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                      )}
                      <div>
                        <div className="text-xs font-semibold text-white">{m.title}</div>
                        <div className="text-[11px] text-slate-400">
                          {m.topic} • ~{m.estimatedHours} hrs
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
