# SkillSphere AI — REST API Reference

Base URL: `http://localhost:5000/api`

| Module | Method & Path | Purpose |
|---|---|---|
| Health | `GET /health` | Backend + AI service health check |
| Auth | `POST /auth/register`, `POST /auth/login`, `POST /auth/refresh`, `GET /auth/me` | JWT authentication |
| Users | `GET /users/profile`, `PATCH /users/profile` | Profile management |
| Dashboard | `GET /dashboard/overview` | Role-aware KPI overview |
| AI Career | `POST /ai/career-guide` | Role readiness & skill gap analysis |
| AI Review | `POST /ai/code-review` | Complexity & readability feedback |
| AI Interview | `POST /ai/interview-feedback` | STAR-method scoring & feedback |
| AI Resume | `POST /ai/resume-enhance` | ATS resume bullet enhancement |
| AI Chat | `POST /ai/chat` | Career & study mentor chat |
| Assessments | `GET /assessments`, `POST /assessments/submit` | Skill assessments |
| Roadmaps | `GET /roadmaps`, `POST /roadmaps/:slug/milestones/:milestoneId/toggle` | Learning paths |
| Courses | `GET /courses`, `POST /courses/:id/enroll`, `POST /courses/:id/lessons/:lessonId/toggle`, `PATCH /courses/:id/preferences` | Video courses |
| Coding | `GET /coding/problems`, `POST /coding/submit`, `GET /coding/submissions` | Coding playground |
| Projects | `GET /projects`, `POST /projects/:id/submit`, `POST /projects/:id/review` | Project builder |
| Resumes | `GET /resumes`, `PUT /resumes` | Resume builder & completeness |
| Portfolios | `GET /portfolios`, `PUT /portfolios`, `GET /portfolios/public/:username` | Public portfolios |
| Interviews | `GET /interviews` | Mock interview question bank |
| Quizzes | `GET /quizzes`, `POST /quizzes/submit`, `GET /quizzes/leaderboard` | Topic quizzes |
| Analytics | `GET /analytics` | Learning streaks & study hours |
| Certificates | `GET /certificates`, `POST /certificates/issue`, `GET /certificates/verify/:id` | QR verification |
| Jobs | `GET /jobs`, `POST /jobs`, `POST /jobs/:id/save`, `POST /jobs/:id/apply` | Job portal |
| Internships | `GET /internships`, `POST /internships`, `POST /internships/:id/apply` | Internship portal |
| Community | `GET /community/posts`, `POST /community/posts`, `POST /community/posts/:id/upvote`, `POST /community/posts/:id/comments`, `POST /community/report` | Forums & moderation |
| Notifications | `GET /notifications`, `PATCH /notifications/:id/read` | In-app alerts |
| Admin | `GET /admin/overview`, `GET /admin/reports`, `PATCH /admin/reports/:id`, `GET /admin/audit-logs` | Governance & audit logs |
