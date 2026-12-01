# SkillSphere AI — Deployment Guide

## Recommended Targets
- **Frontend (`frontend/`):** Vercel (`npm run build` -> `dist/`)
- **Backend (`backend/`):** Render / Railway / AWS ECS (`npm run build` -> `node dist/server.js`)
- **AI Service (`ai-service/`):** Cloud Run / Render / Docker container (`uvicorn app.main:app --host 0.0.0.0 --port 8000`)
- **Database:** MongoDB Atlas + Managed Redis

## Pre-Deployment Checklist
1. Set strong `JWT_SECRET` and `JWT_REFRESH_SECRET` values in environment variables (never commit `.env`).
2. Configure `CLIENT_URL` for strict CORS origin matching.
3. Set `GEMINI_API_KEY` in `ai-service` if live LLM responses are desired.
4. Run `npm test` in `backend/`, `npm run build` in `frontend/`, and `pytest` in `ai-service/`.
