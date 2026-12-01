import { apiClient } from "./api";

export interface LessonItem {
  id: string;
  title: string;
  durationMinutes: number;
  videoUrl: string;
  summary: string;
}

export interface CourseItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  instructorName: string;
  description: string;
  ratingAverage: number;
  ratingCount: number;
  lessons: LessonItem[];
  enrolled: boolean;
  completedLessonIds: string[];
  bookmarked: boolean;
  notes: string;
}

export interface RoadmapItem {
  slug: string;
  title: string;
  level: string;
  description: string;
  milestones: {
    id: string;
    title: string;
    topic: string;
    estimatedHours: number;
  }[];
  completedMilestoneIds: string[];
}

export async function fetchCourses(): Promise<CourseItem[]> {
  const { data } = await apiClient.get<{ success: boolean; courses: CourseItem[] }>(
    "/courses"
  );
  return data.courses;
}

export async function enrollCourse(courseId: string) {
  await apiClient.post(`/courses/${courseId}/enroll`);
}

export async function toggleCourseLesson(courseId: string, lessonId: string) {
  await apiClient.post(`/courses/${courseId}/lessons/${lessonId}/toggle`);
}

export async function saveCoursePrefs(
  courseId: string,
  payload: { bookmarked?: boolean; notes?: string }
) {
  await apiClient.patch(`/courses/${courseId}/preferences`, payload);
}

export async function fetchRoadmaps(): Promise<RoadmapItem[]> {
  const { data } = await apiClient.get<{ success: boolean; roadmaps: RoadmapItem[] }>(
    "/roadmaps"
  );
  return data.roadmaps;
}

export async function toggleMilestone(slug: string, milestoneId: string) {
  await apiClient.post(`/roadmaps/${slug}/milestones/${milestoneId}/toggle`);
}
