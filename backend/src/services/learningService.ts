export interface CourseRecord {
  id: string;
  slug: string;
  title: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  instructorName: string;
  description: string;
  ratingAverage: number;
  ratingCount: number;
  lessons: {
    id: string;
    title: string;
    durationMinutes: number;
    videoUrl: string;
    summary: string;
  }[];
}

export interface EnrollmentState {
  courseId: string;
  completedLessonIds: string[];
  bookmarked: boolean;
  notes: string;
  rating?: number;
  review?: string;
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  topic: string;
  estimatedHours: number;
}

export interface RoadmapRecord {
  slug: string;
  title: string;
  level: string;
  description: string;
  milestones: RoadmapMilestone[];
}

export const SEED_COURSES: CourseRecord[] = [
  {
    id: "course-mern-ts",
    slug: "mern-typescript-fullstack",
    title: "Full-Stack MERN + TypeScript Mastery",
    category: "Web Development",
    level: "Intermediate",
    instructorName: "Ananya Rao",
    description: "Build scalable React, Node.js, Express, and MongoDB apps with strict TypeScript and JWT security.",
    ratingAverage: 4.9,
    ratingCount: 48,
    lessons: [
      { id: "l1", title: "TypeScript Architecture & Monorepo Setup", durationMinutes: 18, videoUrl: "https://example.com/videos/mern-1", summary: "Strict tsconfig, shared types, and clean folder layout." },
      { id: "l2", title: "Express REST APIs with Zod & JWT", durationMinutes: 26, videoUrl: "https://example.com/videos/mern-2", summary: "Request validation, bcrypt hashing, and RBAC middleware." },
      { id: "l3", title: "MongoDB Schema Design & Aggregation", durationMinutes: 24, videoUrl: "https://example.com/videos/mern-3", summary: "Indexes, references, and dashboard analytics queries." },
    ],
  },
  {
    id: "course-python-ai",
    slug: "python-fastapi-ai-engineering",
    title: "Python & FastAPI for AI Microservices",
    category: "AI & ML",
    level: "Beginner",
    instructorName: "Vikram Menon",
    description: "Design fast Python AI services with FastAPI, Pydantic, and LLM integrations.",
    ratingAverage: 4.8,
    ratingCount: 35,
    lessons: [
      { id: "p1", title: "FastAPI Routers & Pydantic Models", durationMinutes: 20, videoUrl: "https://example.com/videos/py-1", summary: "Type-safe request/response schemas and OpenAPI docs." },
      { id: "p2", title: "Integrating Gemini / LLM Pipelines Safely", durationMinutes: 25, videoUrl: "https://example.com/videos/py-2", summary: "Prompt structuring, timeouts, and deterministic fallbacks." },
    ],
  },
  {
    id: "course-dsa-interview",
    slug: "dsa-coding-interview-prep",
    title: "DSA & Coding Interview Accelerator",
    category: "Algorithms",
    level: "Intermediate",
    instructorName: "Karthik Nair",
    description: "Master arrays, hash maps, trees, graphs, and time-complexity optimization.",
    ratingAverage: 4.7,
    ratingCount: 62,
    lessons: [
      { id: "d1", title: "Sliding Window & Two Pointers", durationMinutes: 22, videoUrl: "https://example.com/videos/dsa-1", summary: "Turn O(n^2) loops into linear O(n) solutions." },
      { id: "d2", title: "Trees, Graphs & BFS/DFS Patterns", durationMinutes: 30, videoUrl: "https://example.com/videos/dsa-2", summary: "Traversal patterns frequently asked in interviews." },
    ],
  },
];

export const SEED_ROADMAPS: RoadmapRecord[] = [
  {
    slug: "mern-stack",
    title: "MERN Stack + TypeScript Roadmap",
    level: "Beginner → Job Ready",
    description: "Step-by-step full-stack JavaScript/TypeScript path from UI fundamentals to containerized deployment.",
    milestones: [
      { id: "m1", title: "HTML, CSS & Tailwind Responsive UI", topic: "Frontend Foundations", estimatedHours: 12 },
      { id: "m2", title: "TypeScript & React Hooks + Redux Toolkit", topic: "Modern React", estimatedHours: 18 },
      { id: "m3", title: "Node.js, Express, Zod & JWT Auth", topic: "Backend APIs", estimatedHours: 16 },
      { id: "m4", title: "MongoDB Indexing & Production Docker Deploy", topic: "Data & DevOps", estimatedHours: 14 },
    ],
  },
  {
    slug: "ai-ml",
    title: "AI / ML & FastAPI Roadmap",
    level: "Beginner → Intermediate",
    description: "Learn Python data tooling, machine learning fundamentals, and FastAPI AI service deployment.",
    milestones: [
      { id: "a1", title: "Python, NumPy & Pandas Data Workflows", topic: "Python Core", estimatedHours: 14 },
      { id: "a2", title: "Supervised & Unsupervised ML Models", topic: "Scikit-Learn", estimatedHours: 20 },
      { id: "a3", title: "FastAPI Microservices & LLM Integration", topic: "AI Serving", estimatedHours: 15 },
    ],
  },
  {
    slug: "java-fullstack",
    title: "Java Full Stack Roadmap",
    level: "Beginner → Job Ready",
    description: "Core Java, Spring Boot REST APIs, SQL databases, and React integration.",
    milestones: [
      { id: "j1", title: "Core Java OOP & Collections", topic: "Java Foundations", estimatedHours: 16 },
      { id: "j2", title: "Spring Boot, JPA & PostgreSQL", topic: "Backend Services", estimatedHours: 22 },
      { id: "j3", title: "React Frontend & Docker CI/CD", topic: "Full-Stack Delivery", estimatedHours: 14 },
    ],
  },
];

const memoryEnrollments = new Map<string, Map<string, EnrollmentState>>();
const memoryRoadmapProgress = new Map<string, Set<string>>();

function getUserEnrollmentMap(userId: string): Map<string, EnrollmentState> {
  let map = memoryEnrollments.get(userId);
  if (!map) {
    map = new Map();
    memoryEnrollments.set(userId, map);
  }
  return map;
}

export function listCourses(userId: string, category?: string) {
  const userMap = getUserEnrollmentMap(userId);
  const filtered = category
    ? SEED_COURSES.filter((c) => c.category.toLowerCase() === category.toLowerCase())
    : SEED_COURSES;

  return filtered.map((course) => {
    const enrollment = userMap.get(course.id);
    return {
      ...course,
      enrolled: Boolean(enrollment),
      completedLessonIds: enrollment?.completedLessonIds ?? [],
      bookmarked: enrollment?.bookmarked ?? false,
      notes: enrollment?.notes ?? "",
      rating: enrollment?.rating,
    };
  });
}

export function enrollInCourse(userId: string, courseId: string): EnrollmentState | null {
  const exists = SEED_COURSES.some((c) => c.id === courseId);
  if (!exists) return null;
  const userMap = getUserEnrollmentMap(userId);
  const existing = userMap.get(courseId);
  if (existing) return existing;
  const created: EnrollmentState = {
    courseId,
    completedLessonIds: [],
    bookmarked: false,
    notes: "",
  };
  userMap.set(courseId, created);
  return created;
}

export function toggleLessonCompletion(
  userId: string,
  courseId: string,
  lessonId: string
): EnrollmentState | null {
  const course = SEED_COURSES.find((c) => c.id === courseId);
  if (!course || !course.lessons.some((l) => l.id === lessonId)) return null;
  const enrollment = enrollInCourse(userId, courseId)!;
  const set = new Set(enrollment.completedLessonIds);
  if (set.has(lessonId)) set.delete(lessonId);
  else set.add(lessonId);
  enrollment.completedLessonIds = Array.from(set);
  return enrollment;
}

export function updateCoursePreferences(
  userId: string,
  courseId: string,
  updates: { bookmarked?: boolean; notes?: string; rating?: number; review?: string }
): EnrollmentState | null {
  const enrollment = enrollInCourse(userId, courseId);
  if (!enrollment) return null;
  if (typeof updates.bookmarked === "boolean") enrollment.bookmarked = updates.bookmarked;
  if (typeof updates.notes === "string") enrollment.notes = updates.notes;
  if (typeof updates.rating === "number") enrollment.rating = updates.rating;
  if (typeof updates.review === "string") enrollment.review = updates.review;
  return enrollment;
}

export function listRoadmaps(userId: string) {
  const doneSet = memoryRoadmapProgress.get(userId) ?? new Set<string>();
  return SEED_ROADMAPS.map((rm) => ({
    ...rm,
    completedMilestoneIds: rm.milestones
      .map((m) => m.id)
      .filter((id) => doneSet.has(`${rm.slug}:${id}`)),
  }));
}

export function toggleRoadmapMilestone(userId: string, slug: string, milestoneId: string) {
  const rm = SEED_ROADMAPS.find((r) => r.slug === slug);
  if (!rm || !rm.milestones.some((m) => m.id === milestoneId)) return null;
  let set = memoryRoadmapProgress.get(userId);
  if (!set) {
    set = new Set();
    memoryRoadmapProgress.set(userId, set);
  }
  const key = `${slug}:${milestoneId}`;
  if (set.has(key)) set.delete(key);
  else set.add(key);

  return {
    slug,
    completedMilestoneIds: rm.milestones
      .map((m) => m.id)
      .filter((id) => set!.has(`${slug}:${id}`)),
  };
}
