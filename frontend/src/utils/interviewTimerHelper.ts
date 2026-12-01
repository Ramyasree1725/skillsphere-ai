export function formatElapsedTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = String(seconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

export function starWordCountStatus(answer: string): "Too Short" | "Good" {
  const words = answer.trim().split(/\s+/).filter(Boolean).length;
  return words >= 25 ? "Good" : "Too Short";
}
