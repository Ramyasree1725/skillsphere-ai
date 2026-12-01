# SkillSphere AI

**Learn Skills. Build Projects. Shape Your Future.**

SkillSphere AI is an AI-powered Full-Stack Learning, Skill Development & Career Management Ecosystem built with **MERN + TypeScript + Python AI (FastAPI)** using a **Dark Neon (Purple + Blue)** design system across **all 20 major modules**.

## Architecture

- **`frontend/`** — React 18 + TypeScript + Vite + Tailwind CSS + Redux Toolkit + React Router
- **`backend/`** — Node.js + Express + TypeScript + Mongoose (MongoDB) + JWT + Socket.IO + Zod
- **`ai-service/`** — Python + FastAPI + Pydantic microservices (Career Guide, Skill Recommendations, Code Review, Interview Feedback, Resume Suggestions)
- **`docs/`** — System architecture, module map, and API contracts

## 20 Major Modules

1. Authentication & User Management (`/api/auth`, `/api/users`)
2. Student Dashboard (`/api/dashboard`)
3. AI Career Guide (`/api/ai/career-guide`)
4. Skill Assessment (`/api/assessments`)
5. Personalized Learning Paths (`/api/roadmaps`)
6. Video Course Management (`/api/courses`)
7. Coding Playground (`/api/coding`)
8. AI Code Review (`/api/ai/code-review`)
9. Project Builder (`/api/projects`)
10. Resume Builder (`/api/resumes`)
11. Portfolio Builder (`/api/portfolios`)
12. Interview Preparation (`/api/interviews`)
13. Quiz & Assessment System (`/api/quizzes`)
14. Progress Tracking & Analytics (`/api/analytics`)
15. Certificates (`/api/certificates`)
16. Job Portal (`/api/jobs`)
17. Internship Portal (`/api/internships`)
18. Student Community (`/api/community`)
19. Notifications (`/api/notifications`)
20. Admin Panel (`/api/admin`)

## Quick Start

### 1. Environment Setup
```bash
cp .env.example .env
```

### 2. Run with Docker Compose
```bash
docker compose up --build
```

### 3. Run Services Locally

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

#### Backend
```bash
cd backend
npm install
npm run dev
```

#### AI Service
```bash
cd ai-service
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## Ports

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`
- AI Service (FastAPI Docs): `http://localhost:8000/docs`
- MongoDB: `mongodb://localhost:27017/skillsphere_ai`
- Redis: `redis://localhost:6379`
