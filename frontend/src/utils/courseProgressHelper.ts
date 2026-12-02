import { CourseItem } from "@/services/learningService";

export function totalCourseMinutes(course: CourseItem): number {
  return course.lessons.reduce((sum, l) => sum + l.durationMinutes, 0);
}

export function courseCompletionPercent(course: CourseItem): number {
  if (course.lessons.length === 0) return 0;
  return Math.round((course.completedLessonIds.length / course.lessons.length) * 100);
}
