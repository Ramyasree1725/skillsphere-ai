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
import { SKILLSPHERE_MODULES } from "@/modules/moduleRegistry";

const CUSTOM_STUDENT_PAGES: Record<string, JSX.Element> = {
  "/student/career-guide": <AiCareerGuidePage />,
  "/student/code-review": <AiCodeReviewPage />,
  "/student/interviews": <AiInterviewPage />,
  "/student/resume": <AiResumePage />,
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

      {/* Student Portal (covers student-facing modules) */}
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
        <Route
          path="dashboard"
          element={
            <ModulePlaceholderPage
              title="Trainer Dashboard"
              description="Manage courses, video lessons, student submissions, and cohort progress."
              apiEndpoint="/api/courses"
              phase={3}
            />
          }
        />
        <Route
          path="courses"
          element={
            <ModulePlaceholderPage
              title="Trainer Course Management"
              description="Create, update, and publish structured video courses."
              moduleNumber={6}
              apiEndpoint="/api/courses"
              phase={3}
            />
          }
        />
        <Route
          path="lessons"
          element={
            <ModulePlaceholderPage
              title="Lesson Management"
              description="Upload lessons, organize modules, and attach coding exercises."
              moduleNumber={6}
              apiEndpoint="/api/courses"
              phase={3}
            />
          }
        />
        <Route
          path="assignments"
          element={
            <ModulePlaceholderPage
              title="Assignment & Project Evaluation"
              description="Review student project submissions and publish mentor feedback."
              moduleNumber={9}
              apiEndpoint="/api/projects"
              phase={6}
            />
          }
        />
        <Route
          path="progress"
          element={
            <ModulePlaceholderPage
              title="Student Progress Analytics"
              description="Monitor cohort quiz scores, coding streaks, and roadmap completion."
              moduleNumber={14}
              apiEndpoint="/api/analytics"
              phase={9}
            />
          }
        />
      </Route>

      {/* Recruiter Portal */}
      <Route path="/recruiter" element={<DashboardLayout role="recruiter" />}>
        <Route index element={<Navigate to="/recruiter/dashboard" replace />} />
        <Route
          path="dashboard"
          element={
            <ModulePlaceholderPage
              title="Recruiter Dashboard"
              description="Create job & internship postings and review top matching candidates."
              moduleNumber={16}
              apiEndpoint="/api/jobs"
              phase={7}
            />
          }
        />
        <Route
          path="jobs/new"
          element={
            <ModulePlaceholderPage
              title="Create Job Listing"
              description="Publish full-time roles with required skills and eligibility criteria."
              moduleNumber={16}
              apiEndpoint="/api/jobs"
              phase={7}
            />
          }
        />
        <Route
          path="internships/new"
          element={
            <ModulePlaceholderPage
              title="Create Internship Listing"
              description="Post remote or onsite internships with duration and stipend details."
              moduleNumber={17}
              apiEndpoint="/api/internships"
              phase={7}
            />
          }
        />
        <Route
          path="applications"
          element={
            <ModulePlaceholderPage
              title="Application Tracking"
              description="Review incoming applications and update candidate interview stages."
              moduleNumber={16}
              apiEndpoint="/api/jobs"
              phase={7}
            />
          }
        />
        <Route
          path="candidates"
          element={
            <ModulePlaceholderPage
              title="Candidate Profiles & Portfolios"
              description="Inspect verified SkillSphere AI portfolios, GitHub links, and resumes."
              moduleNumber={11}
              apiEndpoint="/api/portfolios"
              phase={7}
            />
          }
        />
      </Route>

      {/* Admin Portal */}
      <Route path="/admin" element={<DashboardLayout role="admin" />}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route
          path="dashboard"
          element={
            <ModulePlaceholderPage
              title="Admin Panel"
              description="Manage users, trainers, courses, jobs, certificates, moderation, and audit logs."
              moduleNumber={20}
              apiEndpoint="/api/admin"
              phase={9}
            />
          }
        />
        <Route
          path="users"
          element={
            <ModulePlaceholderPage
              title="User & Trainer Management"
              description="Approve trainers, manage role permissions, and inspect account status."
              moduleNumber={20}
              apiEndpoint="/api/admin"
              phase={9}
            />
          }
        />
        <Route
          path="courses"
          element={
            <ModulePlaceholderPage
              title="Course & Certificate Verification"
              description="Review published courses and verify platform certificate records."
              moduleNumber={15}
              apiEndpoint="/api/certificates"
              phase={9}
            />
          }
        />
        <Route
          path="jobs"
          element={
            <ModulePlaceholderPage
              title="Job & Internship Moderation"
              description="Audit recruiter listings and enforce platform quality policies."
              moduleNumber={16}
              apiEndpoint="/api/jobs"
              phase={9}
            />
          }
        />
        <Route
          path="reports"
          element={
            <ModulePlaceholderPage
              title="Reports, Moderation & Audit Logs"
              description="Handle community reports and inspect immutable administrative audit trails."
              moduleNumber={20}
              apiEndpoint="/api/admin"
              phase={9}
            />
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
