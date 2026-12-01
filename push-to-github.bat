@echo off
setlocal
cd /d "%~dp0"

echo === SkillSphere AI - GitHub Push Helper ===
if not exist ".git" (
  git init
)

git branch -M main
git add .
git status

git commit -m "feat: initialize SkillSphere AI Phase 1 foundation and AI studio"

git remote remove origin 2>nul
git remote add origin https://github.com/Ramyasree1725/skillsphere-ai.git

echo.
echo Pushing to https://github.com/Ramyasree1725/skillsphere-ai.git ...
git push -u origin main

echo.
pause
