@echo off
setlocal
cd /d "%~dp0"

if not exist ".env" if exist ".env.example" copy ".env.example" ".env" >nul

echo Installing frontend dependencies if needed...
if not exist "frontend\node_modules" (
  call npm --prefix frontend install
)

echo Installing backend dependencies if needed...
if not exist "backend\node_modules" (
  call npm --prefix backend install
)

echo Starting SkillSphere AI Backend (port 5000) and Frontend (port 5173)...
start "SkillSphere Backend" cmd /k "cd /d %~dp0backend && npm run dev"
start "SkillSphere Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

timeout /t 4 >nul
start "" "http://localhost:5173"
