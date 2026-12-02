export function summarizeSkillGap(matched: string[], gaps: string[]) {
  const total = matched.length + gaps.length;
  const percent = total === 0 ? 0 : Math.round((matched.length / total) * 100);
  return { matchedCount: matched.length, gapCount: gaps.length, percent };
}
