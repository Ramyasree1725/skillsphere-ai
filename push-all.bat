@echo off
setlocal
cd /d "%~dp0"

echo === SkillSphere AI - Commit Phase 3 and Push All ===

git add backend/src/models/Course.ts backend/src/models/Enrollment.ts
git commit -m "feat(courses): add Course and Enrollment Mongoose schemas"

git add backend/src/services/learningService.ts backend/src/routes/courseRoutes.ts backend/src/routes/roadmapRoutes.ts backend/src/routes/index.ts backend/tests/learning.test.ts
git commit -m "feat(learning): implement courses, enrollments, notes, and roadmaps APIs with tests"

git add frontend/src/services/learningService.ts frontend/src/pages/student/CoursesPage.tsx frontend/src/pages/student/RoadmapsPage.tsx frontend/src/routes/AppRoutes.tsx
git commit -m "feat(frontend): build interactive CoursesPage and RoadmapsPage UI"

git add SkillSphere-AI-Preview.html push-all.bat
git commit -m "feat(preview): add interactive Courses and Roadmaps tab to preview HTML"

echo.
echo Pushing all commits to origin/main (make sure Wi-Fi/internet is connected)...
git push -u origin main

echo.
git log -n 12 --oneline
pause
