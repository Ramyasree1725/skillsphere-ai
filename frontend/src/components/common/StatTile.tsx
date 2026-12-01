import { GlassCard } from "./GlassCard";

export function StatTile({ label, value }: { label: string; value: string | number }) {
  return (
    <GlassCard hoverGlow>
      <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
        {label}
      </div>
      <div className="mt-2 text-2xl font-extrabold text-white">{value}</div>
    </GlassCard>
  );
}
