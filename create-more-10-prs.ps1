$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$Owner = "Ramyasree1725"
$Repo = "skillsphere-ai"
$BaseBranch = "main"

Write-Host "=== SkillSphere AI - Creating 10 More Real PRs ===" -ForegroundColor Cyan

git checkout $BaseBranch | Out-Null
$dirty = git status --porcelain
if ($dirty) {
  git add create-more-10-prs.ps1 create-more-10-prs.bat
  git commit -m "chore: add 10-PR batch helper for module test suites" | Out-Null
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
    Branch = "feature/auth-jwt-tokens"
    File   = "backend/tests/jwt.test.ts"
    Commit = "test(auth): add unit tests for JWT access and refresh token helpers"
    Title  = "test(auth): verify JWT signing and refresh token verification"
    Body   = "Adds unit tests for signAccessToken, signRefreshToken, verifyRefreshToken, and tampered token rejection."
    Code   = @'
import { describe, expect, it } from "vitest";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../src/utils/jwt.js";

describe("JWT Token Utilities", () => {
  it("signs and verifies refresh tokens cleanly", () => {
    const payload = { id: "u-10", email: "jwt@skillsphere.ai", role: "student" as const };
    const access = signAccessToken(payload);
    const refresh = signRefreshToken(payload);

    expect(access.split(".").length).toBe(3);
    const decoded = verifyRefreshToken(refresh);
    expect(decoded.email).toBe(payload.email);
    expect(decoded.role).toBe("student");
  });

  it("throws on malformed refresh tokens", () => {
    expect(() => verifyRefreshToken("invalid.token.value")).toThrow();
  });
});
'@
  },
  @{
    Branch = "feature/dashboard-api-aggregation"
    File   = "backend/tests/dashboard.test.ts"
    Commit = "test(dashboard): verify role-specific metrics on /api/dashboard/overview"
    Title  = "test(dashboard): verify role-based dashboard metrics and 401 guard"
    Body   = "Tests unauthenticated 401 handling and distinct metrics returned for trainer and admin tokens."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import { signAccessToken } from "../src/utils/jwt.js";

describe("Role Dashboard Overview API", () => {
  const app = createApp();

  it("rejects unauthenticated requests with 401", async () => {
    const res = await request(app).get("/api/dashboard/overview");
    expect(res.status).toBe(401);
  });

  it("returns trainer metrics for trainer JWT", async () => {
    const token = signAccessToken({ id: "t1", email: "t@skillsphere.ai", role: "trainer" });
    const res = await request(app)
      .get("/api/dashboard/overview")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.role).toBe("trainer");
    expect(res.body.metrics.publishedCourses).toBeGreaterThan(0);
  });

  it("returns admin metrics for admin JWT", async () => {
    const token = signAccessToken({ id: "a1", email: "a@skillsphere.ai", role: "admin" });
    const res = await request(app)
      .get("/api/dashboard/overview")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.role).toBe("admin");
    expect(res.body.metrics.verifiedCertificates).toBeGreaterThan(0);
  });
});
'@
  },
  @{
    Branch = "feature/roadmap-tests"
    File   = "backend/tests/roadmapProgress.test.ts"
    Commit = "test(roadmap): add milestone toggle and 404 validation tests"
    Title  = "test(roadmap): verify milestone toggling and unknown slug handling"
    Body   = "Covers toggling roadmap milestones on/off and 404 responses for invalid roadmap slugs."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Roadmaps Progress API", () => {
  const app = createApp();
  const headers = { "x-user-id": `rm_${Date.now()}` };

  it("toggles milestone completion twice to add and remove", async () => {
    const first = await request(app)
      .post("/api/roadmaps/mern-stack/milestones/m1/toggle")
      .set(headers);
    expect(first.status).toBe(200);
    expect(first.body.completedMilestoneIds).toContain("m1");

    const second = await request(app)
      .post("/api/roadmaps/mern-stack/milestones/m1/toggle")
      .set(headers);
    expect(second.status).toBe(200);
    expect(second.body.completedMilestoneIds).not.toContain("m1");
  });

  it("returns 404 for unknown roadmap slug", async () => {
    const res = await request(app)
      .post("/api/roadmaps/unknown-track/milestones/m1/toggle")
      .set(headers);
    expect(res.status).toBe(404);
  });
});
'@
  },
  @{
    Branch = "feature/course-tests"
    File   = "backend/tests/courseValidation.test.ts"
    Commit = "test(courses): verify preference validation and 404 enrollment guards"
    Title  = "test(courses): test course rating bounds and unknown course 404"
    Body   = "Verifies Zod rejects ratings outside 1-5 and enrollment rejects missing course IDs."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Courses Validation & Error Handling", () => {
  const app = createApp();

  it("returns 404 when enrolling in an unknown course", async () => {
    const res = await request(app).post("/api/courses/non-existent-course/enroll");
    expect(res.status).toBe(404);
  });

  it("rejects out-of-range course ratings with 400", async () => {
    const res = await request(app)
      .patch("/api/courses/course-mern-ts/preferences")
      .send({ rating: 9 });
    expect(res.status).toBe(400);
  });
});
'@
  },
  @{
    Branch = "feature/code-review-tests"
    File   = "backend/tests/codeReviewFallback.test.ts"
    Commit = "test(ai): add code review endpoint validation and fallback tests"
    Title  = "test(ai): test POST /api/ai/code-review validation and response"
    Body   = "Ensures empty code payloads return 400 and valid code returns structured review suggestions."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("AI Code Review Endpoint", () => {
  const app = createApp();

  it("rejects empty code snippets with 400", async () => {
    const res = await request(app).post("/api/ai/code-review").send({
      language: "JavaScript",
      code: "",
    });
    expect(res.status).toBe(400);
  });

  it("returns structured suggestions for valid snippets", async () => {
    const res = await request(app).post("/api/ai/code-review").send({
      language: "TypeScript",
      code: "export const add = (a: number, b: number) => a + b;",
    });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data.suggestions)).toBe(true);
  });
});
'@
  },
  @{
    Branch = "feature/portfolio-tests"
    File   = "backend/tests/portfolioValidation.test.ts"
    Commit = "test(portfolios): verify slug normalization and missing profile 404"
    Title  = "test(portfolios): test public slug normalization and 404 handling"
    Body   = "Verifies spaces/uppercase in portfolio usernames normalize cleanly and missing slugs return 404."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Portfolio Slug & Public Access", () => {
  const app = createApp();

  it("normalizes uppercase and spaces in portfolio username", async () => {
    const res = await request(app).put("/api/portfolios").send({
      username: "Ramya Sri Dev",
      headline: "MERN & AI Engineer",
      about: "Portfolio test",
      skills: ["React", "TypeScript"],
      featuredProjects: ["SkillSphere AI"],
    });
    expect(res.status).toBe(200);
    expect(res.body.portfolio.username).toBe("ramya-sri-dev");
  });

  it("returns 404 for unknown public portfolio slug", async () => {
    const res = await request(app).get("/api/portfolios/public/no-such-user-999");
    expect(res.status).toBe(404);
  });
});
'@
  },
  @{
    Branch = "feature/interview-tests"
    File   = "backend/tests/interviewApi.test.ts"
    Commit = "test(interviews): verify question bank and AI interview feedback APIs"
    Title  = "test(interviews): test interview question bank and feedback endpoint"
    Body   = "Verifies GET /api/interviews returns categorized questions and POST /api/ai/interview-feedback scores answers."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Interview Prep & Feedback APIs", () => {
  const app = createApp();

  it("lists mock interview questions", async () => {
    const res = await request(app).get("/api/interviews");
    expect(res.status).toBe(200);
    expect(res.body.questions.length).toBeGreaterThanOrEqual(3);
  });

  it("evaluates interview answer via /api/ai/interview-feedback", async () => {
    const res = await request(app).post("/api/ai/interview-feedback").send({
      question: "Explain JWT auth",
      answer: "We sign short-lived JWT access tokens and verify role claims in middleware.",
    });
    expect(res.status).toBe(200);
    expect(res.body.data.score).toBeGreaterThan(0);
  });
});
'@
  },
  @{
    Branch = "feature/quiz-tests"
    File   = "backend/tests/quizLeaderboard.test.ts"
    Commit = "test(quizzes): verify leaderboard updates after quiz submission"
    Title  = "test(quizzes): test topic quiz submission and leaderboard API"
    Body   = "Submits a MongoDB topic quiz and verifies GET /api/quizzes/leaderboard includes the recorded entry."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Quiz Leaderboard API", () => {
  const app = createApp();

  it("records quiz score and surfaces it on leaderboard", async () => {
    const userId = `quiz_user_${Date.now()}`;
    const submit = await request(app)
      .post("/api/quizzes/submit")
      .set({ "x-user-id": userId })
      .send({ topic: "MongoDB", answers: { q3: 0 } });
    expect(submit.status).toBe(200);
    expect(submit.body.result.percentage).toBe(100);

    const board = await request(app).get("/api/quizzes/leaderboard");
    expect(board.status).toBe(200);
    expect(board.body.leaderboard.some((r: { userId: string }) => r.userId === userId)).toBe(true);
  });
});
'@
  },
  @{
    Branch = "feature/job-tests"
    File   = "backend/tests/jobFilters.test.ts"
    Commit = "test(jobs): add keyword search, recruiter creation, and save-job tests"
    Title  = "test(jobs): verify job filtering, creation, and save toggles"
    Body   = "Tests GET /api/jobs?q=FastAPI filtering, POST /api/jobs creation, and POST /api/jobs/:jobId/save toggling."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Job Search, Creation & Bookmarking", () => {
  const app = createApp();

  it("filters jobs by skill keyword", async () => {
    const res = await request(app).get("/api/jobs?q=FastAPI");
    expect(res.status).toBe(200);
    expect(res.body.jobs.length).toBeGreaterThanOrEqual(1);
  });

  it("creates a job and toggles saved state", async () => {
    const created = await request(app).post("/api/jobs").send({
      title: "Full-Stack TypeScript Engineer",
      company: "SkillSphere Labs",
      location: "Remote",
      category: "Full-Stack",
      skillsRequired: ["TypeScript", "React"],
      salaryRange: "8 - 12 LPA",
      description: "Build modern full-stack developer tooling.",
    });
    expect(created.status).toBe(201);

    const jobId = created.body.job.id as string;
    const saved = await request(app).post(`/api/jobs/${jobId}/save`);
    expect(saved.status).toBe(200);
    expect(saved.body.savedJobIds).toContain(jobId);
  });
});
'@
  },
  @{
    Branch = "feature/notification-tests"
    File   = "backend/tests/notifications.test.ts"
    Commit = "test(notifications): verify listing, mark-as-read, and 404 guards"
    Title  = "test(notifications): test notifications listing and read status updates"
    Body   = "Covers GET /api/notifications, PATCH /api/notifications/:id/read, and 404 for unknown IDs."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Notifications API", () => {
  const app = createApp();

  it("lists notifications and marks an item as read", async () => {
    const list = await request(app).get("/api/notifications");
    expect(list.status).toBe(200);
    expect(list.body.notifications.length).toBeGreaterThan(0);

    const id = list.body.notifications[0].id as string;
    const readRes = await request(app).patch(`/api/notifications/${id}/read`);
    expect(readRes.status).toBe(200);
    expect(readRes.body.notification.read).toBe(true);
  });

  it("returns 404 for unknown notification ID", async () => {
    const res = await request(app).patch("/api/notifications/unknown-id/read");
    expect(res.status).toBe(404);
  });
});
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
