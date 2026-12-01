const TYPE_LABELS: Record<string, string> = {
  course: "Course Update",
  interview: "Interview Alert",
  job: "Job Opportunity",
  community: "Community Reply",
  system: "Platform Notice",
};

export function formatNotificationType(type: string): string {
  return TYPE_LABELS[type] ?? "Platform Notice";
}
