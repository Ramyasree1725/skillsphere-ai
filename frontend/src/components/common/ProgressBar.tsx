export function ProgressBar({ percent }: { percent: number }) {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
      <div
        className="h-full bg-gradient-to-r from-blue-500 via-violet-500 to-emerald-400 transition-all"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
