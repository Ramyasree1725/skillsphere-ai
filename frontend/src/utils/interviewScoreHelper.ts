export function interviewScoreBand(score: number): "Needs Practice" | "Solid" | "Interview Ready" {
  if (score >= 8) return "Interview Ready";
  if (score >= 5) return "Solid";
  return "Needs Practice";
}
