import { Navigate, Route, Routes } from "react-router-dom";
import { PublicLayout } from "@/layouts/PublicLayout";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { LandingPage } from "@/pages/LandingPage";
import { LoginPage } from "@/pages/auth/LoginPage";
import { RegisterPage } from "@/pages/auth/RegisterPage";
import { ModulePlaceholderPage } from "@/pages/ModulePlaceholderPage";
import { AiCareerGuidePage } from "@/pages/student/AiCareerGuidePage";
import { AiCodeReviewPage } from "@/pages/student/AiCodeReviewPage";
import { AiInterviewPage } from "@/pages/student/AiInterviewPage";
import { AiResumePage } from "@/pages/student/AiResumePage";
import { AnalyticsPage } from "@/pages/student/AnalyticsPage";
import { AssessmentsPage } from "@/pages/student/AssessmentsPage";
import { CertificatesPage } from "@/pages/student/CertificatesPage";
import { CodingPlaygroundPage } from "@/pages/student/CodingPlaygroundPage";
import { CommunityPage } from "@/pages/student/CommunityPage";
import { CoursesPage } from "@/pages/student/CoursesPage";
import { InternshipsPage } from "@/pages/student/InternshipsPage";
import { JobsPage } from "@/pages/student/JobsPage";
import { NotificationsPage } from "@/pages/student/NotificationsPage";
import { PortfolioPage } from "@/pages/student/PortfolioPage";
import { ProfileSettingsPage } from "@/pages/student/ProfileSettingsPage";
import { ProjectsPage } from "@/pages/student/ProjectsPage";
import { QuizzesPage } from "@/pages/student/QuizzesPage";
import { RoadmapsPage } from "@/pages/student/RoadmapsPage";
import { RoleDashboardPage } from "@/pages/dashboards/RoleDashboardPage";
import { TrainerCoursesPage } from "@/pages/trainer/TrainerCoursesPage";
import { TrainerEvaluationsPage } from "@/pages/trainer/TrainerEvaluationsPage";
import { RecruiterJobsPage } from "@/pages/recruiter/RecruiterJobsPage";
import { RecruiterApplicantsPage } from "@/pages/recruiter/RecruiterApplicantsPage";
import { AdminPanelPage } from "@/pages/admin/AdminPanelPage";
import { SKILLSPHERE_MODULES } from "@/modules/moduleRegistry";

const CUSTOM_STUDENT_PAGES: Record<string, JSX.Element> = {
  "/student/profile": <ProfileSettingsPage />,
  "/student/dashboard": <RoleDashboardPage role="student" />,
  "/student/career-guide": <AiCareerGuidePage />,
  "/student/assessments": <AssessmentsPage />,
  "/student/roadmaps": <RoadmapsPage />,
  "/student/courses": <CoursesPage />,
  "/student/playground": <CodingPlaygroundPage />,
  "/student/code-review": <AiCodeReviewPage />,
  "/student/projects": <ProjectsPage />,
  "/student/resume": <AiResumePage />,
  "/student/portfolio": <PortfolioPage />,
  "/student/interviews": <AiInterviewPage />,
  "/student/quizzes": <QuizzesPage />,
  "/student/analytics": <AnalyticsPage />,
  "/student/certificates": <CertificatesPage />,
  "/student/jobs": <JobsPage />,
  "/student/internships": <InternshipsPage />,
  "/student/community": <CommunityPage />,
  "/student/notifications": <NotificationsPage />,
};

export function AppRoutes() {
  const studentModules = SKILLSPHERE_MODULES.filter((m) =>
    m.roles.includes("student")
  );

  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* Student Portal */}
      <Route path="/student" element={<DashboardLayout role="student" />}>
        <Route index element={<Navigate to="/student/dashboard" replace />} />
        {studentModules.map((mod) => (
          <Route
            key={mod.id}
            path={mod.path.replace("/student/", "")}
            element={
              CUSTOM_STUDENT_PAGES[mod.path] ?? (
                <ModulePlaceholderPage
                  title={mod.title}
                  description={mod.description}
                  moduleNumber={mod.id}
                  apiEndpoint={mod.apiEndpoint}
                  phase={mod.phase}
                />
              )
            }
          />
        ))}
      </Route>

      {/* Trainer Portal */}
      <Route path="/trainer" element={<DashboardLayout role="trainer" />}>
        <Route index element={<Navigate to="/trainer/dashboard" replace />} />
        <Route path="dashboard" element={<RoleDashboardPage role="trainer" />} />
        <Route path="courses" element={<TrainerCoursesPage />} />
        <Route path="lessons" element={<TrainerCoursesPage />} />
        <Route path="assignments" element={<TrainerEvaluationsPage />} />
        <Route path="progress" element={<AnalyticsPage />} />
      </Route>

      {/* Recruiter Portal */}
      <Route path="/recruiter" element={<DashboardLayout role="recruiter" />}>
        <Route index element={<Navigate to="/recruiter/dashboard" replace />} />
        <Route path="dashboard" element={<RoleDashboardPage role="recruiter" />} />
        <Route path="jobs/new" element={<RecruiterJobsPage />} />
        <Route path="internships/new" element={<RecruiterJobsPage />} />
        <Route path="applications" element={<RecruiterApplicantsPage />} />
        <Route path="candidates" element={<RecruiterApplicantsPage />} />
      </Route>

      {/* Admin Portal */}
      <Route path="/admin" element={<DashboardLayout role="admin" />}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<RoleDashboardPage role="admin" />} />
        <Route path="users" element={<AdminPanelPage />} />
        <Route path="courses" element={<TrainerCoursesPage />} />
        <Route path="jobs" element={<JobsPage />} />
        <Route path="reports" element={<AdminPanelPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
