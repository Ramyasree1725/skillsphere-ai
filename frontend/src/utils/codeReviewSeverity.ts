export function classifyReviewSuggestion(
  text: string
): "Security" | "Performance" | "Maintainability" {
  const lower = text.toLowerCase();
  if (lower.includes("security") || lower.includes("xss") || lower.includes("eval")) {
    return "Security";
  }
  if (lower.includes("complexity") || lower.includes("o(n")) {
    return "Performance";
  }
  return "Maintainability";
}
