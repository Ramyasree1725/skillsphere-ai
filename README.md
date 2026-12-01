# SkillSphere AI

**Learn Skills. Build Projects. Shape Your Future.**

SkillSphere AI is an AI-powered Full-Stack Learning, Skill Development & Career Management Ecosystem built with **MERN + TypeScript + Python AI (FastAPI)** using a **Dark Neon (Purple + Blue)** design system across **all 20 major modules**.

## Architecture

- **`frontend/`** — React 18 + TypeScript + Vite + Tailwind CSS + Redux Toolkit + Recharts + React Router
- **`backend/`** — Node.js + Express + TypeScript + Mongoose (MongoDB) + JWT + bcrypt + Socket.IO + Zod
- **`ai-service/`** — Python + FastAPI + Pydantic microservices (Career Guide, Recommendations, Code Review, Interview Feedback, Resume & Chat Assistant)
- **`docs/`** — Architecture, 120-commit roadmap, API reference, database schema, security, testing, and deployment docs
- **`.github/workflows/ci.yml`** — GitHub Actions CI pipeline for backend, frontend, and AI service

## Implemented 20 Modules

1. Authentication & User Management (`/api/auth`, `/api/users`)
2. Role-Based Dashboards (`/api/dashboard`)
3. AI Career Guide (`/api/ai/career-guide`, `/api/ai/chat`)
4. Skill Assessment (`/api/assessments`)
5. Personalized Learning Paths (`/api/roadmaps`)
6. Video Course Management (`/api/courses`)
7. Coding Playground (`/api/coding`)
8. AI Code Review (`/api/ai/code-review`)
9. Project Builder (`/api/projects`)
10. Resume Builder (`/api/resumes`, `/api/ai/resume-enhance`)
11. Portfolio Builder (`/api/portfolios`)
12. Interview Preparation (`/api/interviews`, `/api/ai/interview-feedback`)
13. Quiz & Assessment System (`/api/quizzes`)
14. Progress Tracking & Analytics (`/api/analytics`)
15. Certificates (`/api/certificates`)
16. Job Portal (`/api/jobs`)
17. Internship Portal (`/api/internships`)
18. Student Community (`/api/community`)
19. Notifications (`/api/notifications`)
20. Admin Panel (`/api/admin`)

## Quick Start

### Instant Preview (Zero Setup)
Open `SkillSphere-AI-Preview.html` directly in your browser.

### Full Stack via Launcher
Double-click `start-skillsphere.bat` or run:
```bash
cp .env.example .env
docker compose up --build
```
