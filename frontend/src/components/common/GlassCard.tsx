import { ReactNode } from "react";
import { clsx } from "clsx";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverGlow?: boolean;
}

export function GlassCard({
  children,
  className,
  hoverGlow = false,
}: GlassCardProps) {
  return (
    <div
      className={clsx(
        "glass-panel p-6",
        hoverGlow &&
          "transition duration-200 hover:border-violet-500/40 hover:shadow-neon-violet",
        className
      )}
    >
      {children}
    </div>
  );
}
