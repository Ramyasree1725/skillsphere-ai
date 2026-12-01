@echo off
setlocal
cd /d "%~dp0"

echo === SkillSphere AI - Commit and Push Phase 2 Real Features ===

git add docs/120_COMMIT_PLAN.md
git commit -m "docs: add 120-branch and 120-commit roadmap"

git add SkillSphere-AI-Preview.html
git commit -m "feat(preview): add interactive AI Studio with 5 live AI tools"

git add ai-service/
git commit -m "feat(ai): add Gemini client and upgrade FastAPI AI engines"

git add .env.example backend/src/routes/aiRoutes.ts backend/src/routes/index.ts
git commit -m "feat(backend): wire Express AI proxy routes with Zod validation"

git add backend/src/models/User.ts backend/src/utils/jwt.ts backend/src/config/env.ts
git commit -m "feat(auth): add User Mongoose model and JWT token helpers"

git add backend/src/services/authService.ts backend/src/routes/authRoutes.ts backend/src/routes/userRoutes.ts backend/src/routes/dashboardRoutes.ts backend/tests/auth.test.ts
git commit -m "feat(auth): implement auth, profile, and dashboard APIs with tests"

git add frontend/src/services/aiService.ts frontend/src/pages/student/
git commit -m "feat(frontend): add interactive AI Career, Code Review, Interview, and Resume pages"

git add frontend/src/services/authService.ts frontend/src/pages/auth/ frontend/src/pages/dashboards/ frontend/src/routes/AppRoutes.tsx push-phase2-commits.bat
git commit -m "feat(frontend): connect JWT auth and 4 role-based dashboards"

echo.
echo Pushing commits to origin/main...
git push -u origin main

echo.
git log -n 10 --oneline
pause
