$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$Owner = "Ramyasree1725"
$Repo = "skillsphere-ai"
$BaseBranch = "main"

Write-Host "=== SkillSphere AI - Creating Batch 4 (10 More Real PRs) ===" -ForegroundColor Cyan

git checkout $BaseBranch | Out-Null
$dirty = git status --porcelain
if ($dirty) {
  git add create-batch4-10-prs.ps1 create-batch4-10-prs.bat
  git commit -m "chore: add batch 4 PR helper for auth, career, and UI utils" | Out-Null
  git push origin $BaseBranch
}

$UseGhCli = $false
if (Get-Command gh -ErrorAction SilentlyContinue) {
  gh auth status *> $null
  if ($LASTEXITCODE -eq 0) {
    $UseGhCli = $true
    Write-Host "Using authenticated GitHub CLI (gh)..." -ForegroundColor Green
  }
}

$PlainToken = $null
if (-not $UseGhCli) {
  Write-Host ""
  Write-Host "Enter your GitHub Personal Access Token (masked, stays only in memory):" -ForegroundColor Yellow
  $SecureToken = Read-Host "GitHub Token" -AsSecureString
  $Bstr = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($SecureToken)
  $PlainToken = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($Bstr)
  [System.Runtime.InteropServices.Marshal]::ZeroFreeBSTR($Bstr)
}

function Open-GitHubPR {
  param([string]$Branch, [string]$Title, [string]$Body)

  if ($UseGhCli) {
    gh pr create --base $BaseBranch --head $Branch --title $Title --body $Body
    return
  }

  $Headers = @{
    Authorization = "Bearer $PlainToken"
    Accept        = "application/vnd.github+json"
    "User-Agent"  = "SkillSphere-AI-PR-Helper"
  }
  $Payload = @{
    title = $Title
    head  = $Branch
    base  = $BaseBranch
    body  = $Body
  } | ConvertTo-Json -Depth 3

  try {
    $Resp = Invoke-RestMethod -Uri "https://api.github.com/repos/$Owner/$Repo/pulls" -Method Post -Headers $Headers -Body $Payload -ContentType "application/json"
    Write-Host "  PR #$($Resp.number) created: $($Resp.html_url)" -ForegroundColor Green
  } catch {
    Write-Host "  PR notice for ${Branch}: $($_.Exception.Message)" -ForegroundColor Yellow
  }
}

$Features = @(
  @{
    Branch = "feature/auth-password-hash"
    File   = "backend/tests/passwordHash.test.ts"
    Commit = "test(auth): verify wrong password rejection and email normalization"
    Title  = "test(auth): test password verification failure and email casing"
    Body   = "Ensures loginUser normalizes email case and rejects incorrect passwords with ApiError 401."
    Code   = @'
import { describe, expect, it } from "vitest";
import { loginUser, registerUser } from "../src/services/authService.js";

describe("Password Verification & Email Normalization", () => {
  it("logs in regardless of email casing and rejects wrong passwords", async () => {
    const email = `hash_${Date.now()}@SkillSphere.AI`;
    await registerUser({
      name: "Hash Tester",
      email,
      password: "SecurePassword99",
      role: "student",
    });

    const ok = await loginUser({
      email: email.toLowerCase(),
      password: "SecurePassword99",
    });
    expect(ok.user.email).toBe(email.toLowerCase());

    await expect(
      loginUser({ email, password: "WrongPassword" })
    ).rejects.toThrow("Invalid email or password");
  });
});
'@
  },
  @{
    Branch = "feature/auth-register-api"
    File   = "backend/tests/authValidation.test.ts"
    Commit = "test(auth): verify registration input validation and duplicate email 409"
    Title  = "test(auth): test registration Zod validation and duplicate 409 guard"
    Body   = "Verifies short passwords return 400 and duplicate email registration returns 409."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Registration Validation & Duplicate Guard", () => {
  const app = createApp();

  it("rejects passwords shorter than 6 characters with 400", async () => {
    const res = await request(app).post("/api/auth/register").send({
      name: "Short Pass",
      email: `short_${Date.now()}@skillsphere.ai`,
      password: "123",
      role: "student",
    });
    expect(res.status).toBe(400);
  });

  it("rejects duplicate email registration with 409", async () => {
    const email = `dup_${Date.now()}@skillsphere.ai`;
    const first = await request(app).post("/api/auth/register").send({
      name: "First User",
      email,
      password: "Password123",
      role: "student",
    });
    expect(first.status).toBe(201);

    const second = await request(app).post("/api/auth/register").send({
      name: "Second User",
      email,
      password: "Password123",
      role: "student",
    });
    expect(second.status).toBe(409);
  });
});
'@
  },
  @{
    Branch = "feature/auth-login-api"
    File   = "backend/tests/authRefresh.test.ts"
    Commit = "test(auth): verify POST /api/auth/refresh token rotation and 401 guard"
    Title  = "test(auth): test refresh token endpoint and invalid token 401"
    Body   = "Tests issuing a fresh access token via POST /api/auth/refresh and rejecting tampered refresh tokens."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Auth Refresh Token API", () => {
  const app = createApp();

  it("issues a new accessToken for a valid refreshToken", async () => {
    const email = `ref_${Date.now()}@skillsphere.ai`;
    const reg = await request(app).post("/api/auth/register").send({
      name: "Refresh Tester",
      email,
      password: "Password123",
      role: "student",
    });

    const refreshRes = await request(app)
      .post("/api/auth/refresh")
      .send({ refreshToken: reg.body.refreshToken });
    expect(refreshRes.status).toBe(200);
    expect(refreshRes.body.accessToken).toBeTruthy();
  });

  it("returns 401 for an invalid refreshToken", async () => {
    const res = await request(app)
      .post("/api/auth/refresh")
      .send({ refreshToken: "bad.refresh.token" });
    expect(res.status).toBe(401);
  });
});
'@
  },
  @{
    Branch = "feature/auth-profile-api"
    File   = "backend/tests/userProfileUpdate.test.ts"
    Commit = "test(users): verify PATCH /api/users/profile updates bio, skills, and links"
    Title  = "test(users): test authenticated profile updates on /api/users/profile"
    Body   = "Registers a user, updates bio/skills/githubUrl via PATCH /api/users/profile, and verifies persistence."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("User Profile Update API", () => {
  const app = createApp();

  it("updates authenticated user bio, skills, and githubUrl", async () => {
    const email = `prof_${Date.now()}@skillsphere.ai`;
    const reg = await request(app).post("/api/auth/register").send({
      name: "Profile Tester",
      email,
      password: "Password123",
      role: "student",
    });
    const token = reg.body.accessToken as string;

    const patch = await request(app)
      .patch("/api/users/profile")
      .set("Authorization", `Bearer ${token}`)
      .send({
        bio: "Full-Stack MERN & AI learner",
        skills: ["TypeScript", "React", "FastAPI"],
        githubUrl: "https://github.com/Ramyasree1725",
      });
    expect(patch.status).toBe(200);
    expect(patch.body.profile.bio).toBe("Full-Stack MERN & AI learner");
    expect(patch.body.profile.skills).toContain("FastAPI");
  });
});
'@
  },
  @{
    Branch = "feature/course-bookmarks-notes"
    File   = "backend/tests/courseNotes.test.ts"
    Commit = "test(courses): verify per-user course bookmarks and study notes isolation"
    Title  = "test(courses): test per-user bookmarks and study notes persistence"
    Body   = "Ensures bookmarks and notes saved by one student appear in GET /api/courses and remain isolated per user."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Course Bookmarks & Notes Isolation", () => {
  const app = createApp();

  it("persists bookmark and study notes per user", async () => {
    const userA = { "x-user-id": `note_a_${Date.now()}` };
    const userB = { "x-user-id": `note_b_${Date.now()}` };

    await request(app)
      .patch("/api/courses/course-python-ai/preferences")
      .set(userA)
      .send({ bookmarked: true, notes: "Review Pydantic validators" });

    const listA = await request(app).get("/api/courses").set(userA);
    const courseA = listA.body.courses.find((c: { id: string }) => c.id === "course-python-ai");
    expect(courseA.bookmarked).toBe(true);
    expect(courseA.notes).toBe("Review Pydantic validators");

    const listB = await request(app).get("/api/courses").set(userB);
    const courseB = listB.body.courses.find((c: { id: string }) => c.id === "course-python-ai");
    expect(courseB.bookmarked).toBe(false);
  });
});
'@
  },
  @{
    Branch = "feature/project-mentor-feedback"
    File   = "backend/tests/projectReview.test.ts"
    Commit = "test(projects): verify mentor review approval and missing submission 404"
    Title  = "test(projects): test Trainer mentor review approval on /api/projects"
    Body   = "Submits a project, reviews it as Approved via POST /api/projects/:id/review, and tests 404 for missing submissions."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Project Mentor Review API", () => {
  const app = createApp();

  it("approves submitted project with mentor feedback", async () => {
    const studentId = `proj_stu_${Date.now()}`;
    await request(app)
      .post("/api/projects/proj-ecommerce/submit")
      .set({ "x-user-id": studentId })
      .send({
        githubRepoUrl: "https://github.com/Ramyasree1725/skillsphere-ai",
        completedChecklistItems: ["Product catalog API", "JWT auth flow"],
        submit: true,
      });

    const review = await request(app)
      .post("/api/projects/proj-ecommerce/review")
      .send({
        studentId,
        mentorFeedback: "Great modular Express routes and clean UI!",
        approved: true,
      });
    expect(review.status).toBe(200);
    expect(review.body.submission.status).toBe("Approved");
  });

  it("returns 404 when reviewing a non-existent submission", async () => {
    const res = await request(app)
      .post("/api/projects/proj-ecommerce/review")
      .send({
        studentId: "missing-student-xyz",
        mentorFeedback: "N/A",
        approved: false,
      });
    expect(res.status).toBe(404);
  });
});
'@
  },
  @{
    Branch = "feature/resume-ai-bullets"
    File   = "backend/tests/resumeAi.test.ts"
    Commit = "test(ai): test POST /api/ai/resume-enhance validation and ATS output"
    Title  = "test(ai): verify AI resume bullet enhancer endpoint"
    Body   = "Tests POST /api/ai/resume-enhance returns ATS bullet points and validates short descriptions with 400."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("AI Resume Bullet Enhancer API", () => {
  const app = createApp();

  it("rejects short raw descriptions with 400", async () => {
    const res = await request(app).post("/api/ai/resume-enhance").send({
      title: "App",
      rawDescription: "hi",
    });
    expect(res.status).toBe(400);
  });

  it("returns ATS resume bullets for valid project descriptions", async () => {
    const res = await request(app).post("/api/ai/resume-enhance").send({
      title: "SkillSphere AI",
      rawDescription: "Built a full-stack learning and career portal with React and Express.",
    });
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data.bullets)).toBe(true);
    expect(res.body.data.bullets.length).toBeGreaterThanOrEqual(2);
  });
});
'@
  },
  @{
    Branch = "feature/ai-career-chatbot"
    File   = "backend/tests/aiChat.test.ts"
    Commit = "test(ai): verify POST /api/ai/chat mentor replies and validation"
    Title  = "test(ai): test AI career mentor chat endpoint"
    Body   = "Tests POST /api/ai/chat returns a structured reply and rejects empty messages with 400."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("AI Career Mentor Chat API", () => {
  const app = createApp();

  it("rejects empty chat messages with 400", async () => {
    const res = await request(app).post("/api/ai/chat").send({ message: "" });
    expect(res.status).toBe(400);
  });

  it("returns helpful career guidance for valid messages", async () => {
    const res = await request(app).post("/api/ai/chat").send({
      message: "How should I prepare for MERN interviews?",
    });
    expect(res.status).toBe(200);
    expect(typeof res.body.data.reply).toBe("string");
    expect(res.body.data.reply.length).toBeGreaterThan(10);
  });
});
'@
  },
  @{
    Branch = "feature/job-portal-ui"
    File   = "frontend/src/utils/jobFilterHelpers.ts"
    Commit = "feat(jobs): add skill tag matcher and job listing formatters"
    Title  = "feat(jobs): add job skill matching and formatting helpers"
    Body   = "Adds pure TypeScript utilities for filtering jobs by skill overlap and formatting job metadata."
    Code   = @'
import { JobItem } from "@/services/opportunityService";

export function countMatchingSkills(job: JobItem, userSkills: string[]): number {
  const normalized = new Set(userSkills.map((s) => s.trim().toLowerCase()));
  return job.skillsRequired.filter((req) => normalized.has(req.toLowerCase())).length;
}

export function sortJobsBySkillMatch(jobs: JobItem[], userSkills: string[]): JobItem[] {
  return [...jobs].sort(
    (a, b) => countMatchingSkills(b, userSkills) - countMatchingSkills(a, userSkills)
  );
}
'@
  },
  @{
    Branch = "feature/dashboard-student-overview"
    File   = "frontend/src/utils/dashboardFormatters.ts"
    Commit = "feat(dashboard): add study hours and goal percentage formatters"
    Title  = "feat(dashboard): add dashboard metric and streak formatting helpers"
    Body   = "Adds formatting utilities for study hours, goal completion percentage, and streak labels."
    Code   = @'
export function formatLearningHours(hours: number): string {
  return `${hours.toFixed(1)} hrs`;
}

export function calculateGoalPercent(completed: number, target: number): number {
  if (target <= 0) return 0;
  return Math.min(100, Math.round((completed / target) * 100));
}

export function formatStreakLabel(days: number): string {
  return days === 1 ? "1 Day Streak" : `${days} Days Streak`;
}
'@
  }
)

foreach ($Item in $Features) {
  Write-Host ""
  Write-Host "Processing $($Item.Branch)..." -ForegroundColor Cyan
  git checkout -B $Item.Branch $BaseBranch | Out-Null

  $ParentDir = Split-Path -Parent $Item.File
  if ($ParentDir -and -not (Test-Path $ParentDir)) {
    New-Item -ItemType Directory -Path $ParentDir -Force | Out-Null
  }
  Set-Content -Path $Item.File -Value $Item.Code -Encoding UTF8

  git add $Item.File
  git commit -m $Item.Commit | Out-Null
  git push -u origin $Item.Branch --force-with-lease

  Open-GitHubPR -Branch $Item.Branch -Title $Item.Title -Body $Item.Body
}

git checkout $BaseBranch | Out-Null
$PlainToken = $null
Write-Host ""
Write-Host "Done! View all Pull Requests at: https://github.com/$Owner/$Repo/pulls" -ForegroundColor Green
