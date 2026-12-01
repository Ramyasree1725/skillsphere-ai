export interface QuizQuestion {
  id: string;
  topic: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizSubmissionResult {
  userId: string;
  topic: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  skillLevel: "Beginner" | "Intermediate" | "Advanced";
  explanations: { questionId: string; correct: boolean; explanation: string }[];
  submittedAt: string;
}

export const QUESTION_BANK: QuizQuestion[] = [
  {
    id: "q1",
    topic: "TypeScript",
    difficulty: "Beginner",
    prompt: "Which TypeScript utility type makes all properties of T optional?",
    options: ["Required<T>", "Partial<T>", "Readonly<T>", "Pick<T, K>"],
    correctIndex: 1,
    explanation: "Partial<T> marks every property on type T as optional.",
  },
  {
    id: "q2",
    topic: "Node.js",
    difficulty: "Intermediate",
    prompt: "Why should arbitrary user code never run inside the main Node.js Express server?",
    options: [
      "It slows down CSS rendering",
      "It blocks the event loop and risks RCE/host compromise",
      "MongoDB rejects async code",
      "JWT tokens expire faster",
    ],
    correctIndex: 1,
    explanation: "Untrusted code must run in an isolated container/sandbox with CPU, memory, and time limits.",
  },
  {
    id: "q3",
    topic: "MongoDB",
    difficulty: "Beginner",
    prompt: "Which Mongoose method creates a unique index on a schema field?",
    options: ["unique: true", "distinct: true", "primary: true", "single: true"],
    correctIndex: 0,
    explanation: "Setting unique: true on a field tells MongoDB to enforce uniqueness via an index.",
  },
  {
    id: "q4",
    topic: "React",
    difficulty: "Intermediate",
    prompt: "What is the primary purpose of Redux Toolkit's createSlice?",
    options: [
      "Direct DOM manipulation",
      "Combine reducers and action creators cleanly",
      "Compile Tailwind CSS",
      "Connect directly to MongoDB",
    ],
    correctIndex: 1,
    explanation: "createSlice generates action creators and immutable-style reducers powered by Immer.",
  },
];

const quizHistory: QuizSubmissionResult[] = [];

export function getQuestionsByFilter(topic?: string, difficulty?: string) {
  return QUESTION_BANK.filter((q) => {
    if (topic && q.topic.toLowerCase() !== topic.toLowerCase()) return false;
    if (difficulty && q.difficulty.toLowerCase() !== difficulty.toLowerCase()) return false;
    return true;
  }).map(({ correctIndex: _hidden, ...publicQuestion }) => publicQuestion);
}

export function gradeSubmission(
  userId: string,
  topic: string,
  answers: Record<string, number>
): QuizSubmissionResult {
  const scoped = topic
    ? QUESTION_BANK.filter((q) => q.topic.toLowerCase() === topic.toLowerCase())
    : QUESTION_BANK;
  const targets = scoped.length > 0 ? scoped : QUESTION_BANK;

  let score = 0;
  const explanations = targets.map((q) => {
    const correct = answers[q.id] === q.correctIndex;
    if (correct) score += 1;
    return { questionId: q.id, correct, explanation: q.explanation };
  });

  const percentage = Math.round((score / targets.length) * 100);
  const skillLevel =
    percentage >= 80 ? "Advanced" : percentage >= 50 ? "Intermediate" : "Beginner";

  const result: QuizSubmissionResult = {
    userId,
    topic: topic || "General",
    score,
    totalQuestions: targets.length,
    percentage,
    skillLevel,
    explanations,
    submittedAt: new Date().toISOString(),
  };
  quizHistory.unshift(result);
  return result;
}

export function getLeaderboard() {
  return quizHistory.slice(0, 10);
}
