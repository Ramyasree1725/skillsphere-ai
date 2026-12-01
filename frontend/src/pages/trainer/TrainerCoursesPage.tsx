import { GlassCard } from "@/components/common/GlassCard";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";

export function TrainerCoursesPage() {
  const courses = [
    { title: "Full-Stack MERN + TypeScript Mastery", students: 84, lessons: 12, status: "Published" },
    { title: "Python & FastAPI AI Microservices", students: 58, lessons: 9, status: "Published" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        moduleNumber={6}
        badge="Trainer Studio"
        title="Trainer Course & Lesson Management"
        description="Manage your published courses, video lessons, and student enrollments."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {courses.map((c) => (
          <GlassCard key={c.title} className="space-y-2">
            <StatusBadge label={c.status} variant="emerald" />
            <h2 className="text-lg font-bold text-white">{c.title}</h2>
            <p className="text-xs text-slate-400">
              {c.students} enrolled students • {c.lessons} lessons
            </p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
