export function moderationQueueStatus(openReports: number): "Healthy" | "Attention" {
  return openReports > 10 ? "Attention" : "Healthy";
}
