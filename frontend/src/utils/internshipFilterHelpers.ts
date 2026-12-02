import { InternshipItem } from "@/services/opportunityService";

export function filterInternships(
  items: InternshipItem[],
  mode?: string,
  maxWeeks?: number
): InternshipItem[] {
  return items.filter((item) => {
    if (mode && item.mode.toLowerCase() !== mode.toLowerCase()) return false;
    if (typeof maxWeeks === "number" && item.durationWeeks > maxWeeks) return false;
    return true;
  });
}
