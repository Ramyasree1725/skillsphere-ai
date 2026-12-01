@echo off
setlocal
cd /d "%~dp0"

echo === SkillSphere AI - Creating and Pushing 120 Feature Branches ===

git checkout main
git add create-120-branches.bat
git commit -m "chore: add 120-branch creation and push script"

for %%B in (
  feature/auth-user-model
  feature/auth-password-hash
  feature/auth-jwt-tokens
  feature/auth-register-api
  feature/auth-login-api
  feature/auth-rbac-middleware
  feature/auth-profile-api
  feature/auth-ui-pages
  feature/dashboard-student-overview
  feature/dashboard-trainer-overview
  feature/dashboard-recruiter-overview
  feature/dashboard-admin-overview
  feature/dashboard-api-aggregation
  feature/ai-career-fastapi-baseline
  feature/ai-career-gemini-client
  feature/ai-career-gap-engine
  feature/ai-career-express-proxy
  feature/ai-career-chatbot
  feature/ai-career-ui
  feature/ai-career-tests
  feature/assessment-schema
  feature/assessment-seed
  feature/assessment-timer-api
  feature/assessment-scoring
  feature/assessment-ui
  feature/assessment-tests
  feature/roadmap-schema
  feature/roadmap-templates
  feature/roadmap-ai-recommender
  feature/roadmap-progress-api
  feature/roadmap-ui
  feature/roadmap-tests
  feature/course-schema
  feature/course-crud-api
  feature/lesson-crud-api
  feature/course-enroll-api
  feature/course-bookmarks-notes
  feature/course-ratings-reviews
  feature/course-catalog-ui
  feature/course-tests
  feature/coding-problem-schema
  feature/coding-problem-crud
  feature/coding-sandbox-worker
  feature/coding-test-runner
  feature/coding-history-api
  feature/coding-editor-ui
  feature/coding-results-panel
  feature/coding-sandbox-tests
  feature/code-review-static
  feature/code-review-llm
  feature/code-review-schema
  feature/code-review-api
  feature/code-review-ui
  feature/code-review-tests
  feature/project-schema
  feature/project-catalog-api
  feature/project-checklist-api
  feature/project-github-submit
  feature/project-mentor-feedback
  feature/project-builder-ui
  feature/resume-schema
  feature/resume-crud-api
  feature/resume-ai-bullets
  feature/resume-pdf-export
  feature/resume-tests
  feature/portfolio-schema
  feature/portfolio-crud-api
  feature/portfolio-public-api
  feature/portfolio-templates-ui
  feature/portfolio-tests
  feature/interview-schema
  feature/interview-question-bank
  feature/interview-ai-evaluator
  feature/interview-session-api
  feature/interview-report-api
  feature/interview-ui
  feature/interview-tests
  feature/quiz-schema
  feature/quiz-engine-api
  feature/quiz-leaderboard-api
  feature/quiz-center-ui
  feature/quiz-tests
  feature/analytics-aggregation
  feature/analytics-streaks
  feature/analytics-trainer-view
  feature/analytics-charts-ui
  feature/analytics-tests
  feature/certificate-schema
  feature/certificate-issue-verify
  feature/certificate-ui
  feature/certificate-tests
  feature/job-schema
  feature/job-crud-api
  feature/job-search-filters
  feature/job-apply-save-api
  feature/job-portal-ui
  feature/job-tests
  feature/internship-schema
  feature/internship-filter-api
  feature/internship-apply-ui
  feature/internship-tests
  feature/community-schema
  feature/community-posts-api
  feature/community-reporting
  feature/community-forum-ui
  feature/community-tests
  feature/notification-schema
  feature/notification-socket-io
  feature/notification-center-ui
  feature/notification-tests
  feature/admin-audit-log-schema
  feature/admin-user-management
  feature/admin-trainer-approval
  feature/admin-course-moderation
  feature/admin-job-moderation
  feature/admin-certificate-audit
  feature/admin-content-reports
  feature/admin-platform-analytics
  feature/admin-panel-ui
  feature/admin-e2e-security
) do (
  git branch -f %%B main
)

echo.
echo Pushing main and all 120 feature branches to GitHub...
git push origin --all

echo.
echo Total local branches:
git branch | find /c /v ""
pause
