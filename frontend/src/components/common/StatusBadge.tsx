import { clsx } from "clsx";

interface StatusBadgeProps {
  label: string;
  variant?: "blue" | "violet" | "emerald" | "slate";
}

const variantClasses: Record<NonNullable<StatusBadgeProps["variant"]>, string> = {
  blue: "border-blue-500/30 bg-blue-500/15 text-blue-300",
  violet: "border-violet-500/30 bg-violet-500/15 text-violet-300",
  emerald: "border-emerald-500/30 bg-emerald-500/15 text-emerald-300",
  slate: "border-white/15 bg-white/5 text-slate-300",
};

export function StatusBadge({ label, variant = "violet" }: StatusBadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
        variantClasses[variant]
      )}
    >
      {label}
    </span>
  );
}
