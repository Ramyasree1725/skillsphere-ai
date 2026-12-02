export function formatCourseRating(avg: number, count: number): string {
  return `${avg.toFixed(1)} / 5 (${count} reviews)`;
}

export function pendingReviewLabel(pending: number): string {
  return pending === 0 ? "All caught up" : `${pending} pending reviews`;
}
