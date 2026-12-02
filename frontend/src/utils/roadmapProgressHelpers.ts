import { RoadmapItem } from "@/services/learningService";

export function calculateRoadmapHours(roadmap: RoadmapItem): {
  totalHours: number;
  completedHours: number;
  remainingHours: number;
} {
  const doneSet = new Set(roadmap.completedMilestoneIds);
  let totalHours = 0;
  let completedHours = 0;

  for (const m of roadmap.milestones) {
    totalHours += m.estimatedHours;
    if (doneSet.has(m.id)) completedHours += m.estimatedHours;
  }

  return {
    totalHours,
    completedHours,
    remainingHours: Math.max(0, totalHours - completedHours),
  };
}
