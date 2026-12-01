import { useEffect, useState } from "react";
import { Bookmark, CheckCircle2, Circle, PlayCircle } from "lucide-react";
import { GlassCard } from "@/components/common/GlassCard";
import { StatusBadge } from "@/components/common/StatusBadge";
import {
  CourseItem,
  enrollCourse,
  fetchCourses,
  saveCoursePrefs,
  toggleCourseLesson,
} from "@/services/learningService";

export function CoursesPage() {
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});
  const [offlineNote, setOfflineNote] = useState<string | null>(null);

  const load = async () => {
    try {
      const list = await fetchCourses();
      setCourses(list);
      const drafts: Record<string, string> = {};
      list.forEach((c) => {
        drafts[c.id] = c.notes || "";
      });
      setNotesDraft(drafts);
      setOfflineNote(null);
    } catch {
      setOfflineNote("Start backend on port 5000 to sync enrollments and lesson progress.");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const categories = ["All", ...Array.from(new Set(courses.map((c) => c.category)))];
  const visible =
    selectedCategory === "All"
      ? courses
      : courses.filter((c) => c.category === selectedCategory);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <StatusBadge label="Module 6" variant="blue" />
            <StatusBadge label="Video Course Management" variant="violet" />
          </div>
          <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
            Courses & Video Lessons
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Enroll in courses, mark lessons complete, save bookmarks, and keep study notes.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? "bg-violet-600/35 text-white ring-1 ring-violet-500/50"
                  : "border border-white/10 bg-white/5 text-slate-300 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {offlineNote && (
        <GlassCard className="border-amber-500/30 text-sm text-amber-200">
          {offlineNote}
        </GlassCard>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {visible.map((course) => {
          const completedCount = course.completedLessonIds.length;
          const totalLessons = course.lessons.length || 1;
          const percent = Math.round((completedCount / totalLessons) * 100);

          return (
            <GlassCard key={course.id} className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <StatusBadge label={course.category} variant="blue" />
                    <StatusBadge label={course.level} variant="slate" />
                  </div>
                  <h2 className="mt-2 text-lg font-bold text-white">{course.title}</h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Instructor: {course.instructorName} • ★ {course.ratingAverage} ({course.ratingCount})
                  </p>
                </div>

                <button
                  type="button"
                  onClick={async () => {
                    await saveCoursePrefs(course.id, { bookmarked: !course.bookmarked });
                    await load();
                  }}
                  className={`rounded-lg border p-2 transition ${
                    course.bookmarked
                      ? "border-violet-500/50 bg-violet-500/20 text-violet-300"
                      : "border-white/10 text-slate-400 hover:text-white"
                  }`}
                  aria-label="Bookmark course"
                >
                  <Bookmark className="h-4 w-4" />
                </button>
              </div>

              <p className="text-sm text-slate-300">{course.description}</p>

              <div>
                <div className="mb-1 flex justify-between text-xs text-slate-400">
                  <span>Progress</span>
                  <span>{percent}% ({completedCount}/{totalLessons} lessons)</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-violet-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>

              {!course.enrolled ? (
                <button
                  type="button"
                  onClick={async () => {
                    await enrollCourse(course.id);
                    await load();
                  }}
                  className="neon-gradient-btn rounded-xl px-4 py-2 text-sm font-semibold"
                >
                  Enroll in Course
                </button>
              ) : (
                <div className="space-y-3 border-t border-white/10 pt-3">
                  <div className="space-y-2">
                    {course.lessons.map((lesson) => {
                      const done = course.completedLessonIds.includes(lesson.id);
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={async () => {
                            await toggleCourseLesson(course.id, lesson.id);
                            await load();
                          }}
                          className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-[#06091A] px-3 py-2 text-left text-xs transition hover:border-violet-500/40"
                        >
                          <span className="flex items-center gap-2 text-slate-200">
                            {done ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                            ) : (
                              <Circle className="h-4 w-4 text-slate-500" />
                            )}
                            <PlayCircle className="h-3.5 w-3.5 text-blue-400" />
                            {lesson.title}
                          </span>
                          <span className="text-slate-400">{lesson.durationMinutes}m</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="space-y-2">
                    <textarea
                      rows={2}
                      placeholder="Write personal study notes for this course..."
                      value={notesDraft[course.id] ?? ""}
                      onChange={(e) =>
                        setNotesDraft((prev) => ({ ...prev, [course.id]: e.target.value }))
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#06091A] p-2.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                    <button
                      type="button"
                      onClick={async () => {
                        await saveCoursePrefs(course.id, { notes: notesDraft[course.id] || "" });
                        await load();
                      }}
                      className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10"
                    >
                      Save Notes
                    </button>
                  </div>
                </div>
              )}
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
