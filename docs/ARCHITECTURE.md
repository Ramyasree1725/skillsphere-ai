# SkillSphere AI — Finalized Architecture Blueprint

## Finalized Specifications
- **Scope:** All 20 Major Modules
- **UI Design Theme:** Dark Neon — Deep Navy (`#06091A`), Deep Purple (`#120E2D`), Electric Blue (`#3B82F6`), Neon Violet (`#8B5CF6`), Emerald Success (`#10B981`)
- **Stack:** MERN + TypeScript + Python AI (FastAPI)

## User Roles
- `student` — Courses, coding playground, quizzes, projects, resume, portfolio, mock interviews, jobs & internships
- `trainer` — Course & lesson authoring, assignment evaluation, student progress tracking
- `recruiter` — Job & internship listings, application review, candidate discovery
- `admin` — Platform moderation, user/trainer/course/job management, certificate verification, analytics, audit logs

## Service Communication Flow
1. **React + TypeScript Frontend** sends authenticated REST/WebSocket requests to the **Express + TypeScript Backend**.
2. **Express Backend** validates payloads (Zod), enforces JWT + Role-Based Access Control (RBAC), persists state in **MongoDB** via Mongoose, and emits real-time events via **Socket.IO**.
3. For AI tasks (Career Guide, Skill Gap Analysis, Code Review, Interview Feedback, Resume Review), the Express Backend calls the internal **FastAPI AI Microservice** over HTTP with `X-AI-Service-Key` authentication.
4. Arbitrary user code in the **Coding Playground** must execute inside an isolated sandbox container/worker with strict CPU, memory, and timeout limits — never directly inside the Express server process.

## Development Phases
- **Phase 1 (Current):** Monorepo foundation, environment config, Docker Compose, React/TS Dark Neon UI shell, Express/TS modular API skeleton, FastAPI AI service skeleton.
- **Phase 2:** Authentication, JWT + refresh tokens, RBAC middleware, and full 4-role dashboards.
- **Phase 3–10:** Incremental module implementation across learning, coding sandbox, AI engines, career tools, community, admin analytics, and automated tests.
