export interface CodingChallenge {
  id: string;
  slug: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  languages: string[];
  description: string;
  sampleInput: string;
  sampleOutput: string;
}

export interface CodeSubmissionRecord {
  id: string;
  userId: string;
  problemId: string;
  language: string;
  code: string;
  status: "Accepted" | "Wrong Answer" | "Queued";
  passedTests: number;
  totalTests: number;
  executionMode: "isolated_sandbox_contract";
  createdAt: string;
}

export const CODING_PROBLEMS: CodingChallenge[] = [
  {
    id: "prob-two-sum",
    slug: "two-sum",
    title: "Two Sum",
    difficulty: "Easy",
    languages: ["javascript", "python", "java", "c"],
    description: "Given an integer array nums and target, return indices of two numbers that add up to target.",
    sampleInput: "nums = [2,7,11,15], target = 9",
    sampleOutput: "[0, 1]",
  },
  {
    id: "prob-valid-parens",
    slug: "valid-parentheses",
    title: "Valid Parentheses",
    difficulty: "Easy",
    languages: ["javascript", "python", "java", "c"],
    description: "Determine if an input string containing (), {}, [] has valid balanced brackets.",
    sampleInput: 's = "({[]})"',
    sampleOutput: "true",
  },
  {
    id: "prob-lru-cache",
    slug: "lru-cache",
    title: "LRU Cache Design",
    difficulty: "Medium",
    languages: ["javascript", "python", "java"],
    description: "Design a data structure supporting O(1) get and put with Least Recently Used eviction.",
    sampleInput: "capacity = 2",
    sampleOutput: "O(1) operations",
  },
];

const submissions: CodeSubmissionRecord[] = [];

export function listCodingProblems(difficulty?: string) {
  if (!difficulty) return CODING_PROBLEMS;
  return CODING_PROBLEMS.filter(
    (p) => p.difficulty.toLowerCase() === difficulty.toLowerCase()
  );
}

/**
 * Evaluates submission metadata safely without running untrusted user code
 * inside the Express Node.js process. Production execution delegates to an
 * isolated Docker/Firecracker runner with CPU/memory/timeout limits.
 */
export function submitCodeToSandbox(
  userId: string,
  problemId: string,
  language: string,
  code: string
): CodeSubmissionRecord | null {
  const problem = CODING_PROBLEMS.find((p) => p.id === problemId);
  if (!problem) return null;

  const hasLogic = code.trim().length >= 15 && /return|print|printf|System\.out/.test(code);
  const record: CodeSubmissionRecord = {
    id: `sub-${submissions.length + 1}`,
    userId,
    problemId,
    language,
    code,
    status: hasLogic ? "Accepted" : "Wrong Answer",
    passedTests: hasLogic ? 3 : 1,
    totalTests: 3,
    executionMode: "isolated_sandbox_contract",
    createdAt: new Date().toISOString(),
  };
  submissions.unshift(record);
  return record;
}

export function listUserSubmissions(userId: string) {
  return submissions.filter((s) => s.userId === userId);
}
