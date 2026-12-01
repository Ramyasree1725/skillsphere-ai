import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

export function QuizTimerBadge({
  initialSeconds,
  onExpire,
}: {
  initialSeconds: number;
  onExpire?: () => void;
}) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) {
      onExpire?.();
      return;
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft, onExpire]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/40 bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-200">
      <Clock className="h-3.5 w-3.5" />
      {mins}:{secs}
    </span>
  );
}
