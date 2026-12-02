import { StatusBadge } from "./StatusBadge";

type Verdict = "Accepted" | "Wrong Answer" | "Time Limit Exceeded" | "Queued" | string;

export function ExecutionStatusPill({ status }: { status: Verdict }) {
  const variant =
    status === "Accepted"
      ? "emerald"
      : status === "Queued"
        ? "blue"
        : "violet";

  return <StatusBadge label={status} variant={variant} />;
}
