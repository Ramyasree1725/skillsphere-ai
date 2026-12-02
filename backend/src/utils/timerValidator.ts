/**
 * Validate whether an assessment submission was received within the allowed
 * time window (durationMinutes + optional graceSeconds).
 */
export function isWithinAssessmentWindow(
  startedAtIso: string,
  submittedAtIso: string,
  durationMinutes: number,
  graceSeconds = 15
): boolean {
  const startMs = Date.parse(startedAtIso);
  const endMs = Date.parse(submittedAtIso);
  if (Number.isNaN(startMs) || Number.isNaN(endMs) || endMs < startMs) {
    return false;
  }
  const limitMs = (durationMinutes * 60 + graceSeconds) * 1000;
  return endMs - startMs <= limitMs;
}
