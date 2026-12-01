import { Response, Router } from "express";
import { authenticate, AuthenticatedRequest } from "../middleware/auth.js";

export const dashboardRouter = Router();

const ROLE_DASHBOARD_OVERVIEW = {
  student: {
    enrolledCourses: 4,
    completedCourses: 1,
    learningHours: 28.5,
    codingProblemsSolved: 19,
    averageQuizScore: 84,
    upcomingInterviews: 2,
    activeRoadmap: "MERN + TypeScript + Python AI",
  },
  trainer: {
    publishedCourses: 6,
    totalStudents: 142,
    pendingAssignments: 11,
    averageCourseRating: 4.8,
  },
  recruiter: {
    activeJobs: 5,
    activeInternships: 3,
    totalApplicants: 68,
    shortlistedCandidates: 14,
  },
  admin: {
    totalUsers: 1280,
    activeCourses: 42,
    openReports: 3,
    verifiedCertificates: 315,
  },
};

dashboardRouter.get("/overview", authenticate, (req: AuthenticatedRequest, res: Response) => {
  const role = req.user?.role ?? "student";
  res.json({
    success: true,
    role,
    metrics: ROLE_DASHBOARD_OVERVIEW[role],
  });
});
