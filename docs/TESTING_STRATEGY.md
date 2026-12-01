# SkillSphere AI — Testing Strategy

- **Backend Unit & API Tests (`backend/tests/`):** Vitest + Supertest covering health, auth/RBAC, courses/roadmaps, assessments/quizzes, coding sandbox contract, projects, resume/portfolio, certificates, jobs/internships, community, and admin analytics.
- **AI Service Tests (`ai-service/tests/`):** Pytest + FastAPI `TestClient` covering `/health`, `/career/analyze`, `/code-review/evaluate`, `/interview/feedback`, `/assistant/resume-enhance`, and `/assistant/chat`.
- **Frontend Type & Build Verification:** Strict TypeScript (`tsc -b`) + Vite production bundle (`vite build`).
