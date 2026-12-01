export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-white/15 bg-[#0D1229]/60 p-8 text-center">
      <div className="text-base font-semibold text-white">{title}</div>
      <p className="mt-1 text-sm text-slate-400">{description}</p>
    </div>
  );
}
