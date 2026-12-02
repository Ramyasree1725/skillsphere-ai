export function formatOptionLabel(index: number, text: string): string {
  const letter = String.fromCharCode(65 + index);
  return `${letter}. ${text}`;
}

export function countAnswered(answers: Record<string, number>): number {
  return Object.keys(answers).length;
}
