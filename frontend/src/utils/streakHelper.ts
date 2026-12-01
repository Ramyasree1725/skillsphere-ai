export function streakTierLabel(days: number): "Starter" | "Consistent" | "Unstoppable" {
  if (days >= 14) return "Unstoppable";
  if (days >= 5) return "Consistent";
  return "Starter";
}
