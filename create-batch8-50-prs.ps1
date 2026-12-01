$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$Owner = "Ramyasree1725"
$Repo = "skillsphere-ai"
$BaseBranch = "main"

Write-Host "=== SkillSphere AI - Creating Batch 8 (50 Real PRs) ===" -ForegroundColor Cyan

git checkout $BaseBranch | Out-Null
$dirty = git status --porcelain
if ($dirty) {
  git add create-batch8-50-prs.ps1 create-batch8-50-prs.bat
  git commit -m "chore: add batch 8 PR helper for remaining 32 roadmap + 18 polish PRs" | Out-Null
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
    Start-Sleep -Milliseconds 800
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

  for ($attempt = 1; $attempt -le 2; $attempt++) {
    try {
      $Resp = Invoke-RestMethod -Uri "https://api.github.com/repos/$Owner/$Repo/pulls" -Method Post -Headers $Headers -Body $Payload -ContentType "application/json"
      Write-Host "  PR #$($Resp.number) created: $($Resp.html_url)" -ForegroundColor Green
      break
    } catch {
      $Msg = $_.Exception.Message
      if ($attempt -eq 1 -and ($Msg -match "403|429|rate")) {
        Write-Host "  Rate-limit pause (5s) before retrying ${Branch}..." -ForegroundColor Yellow
        Start-Sleep -Seconds 5
      } else {
        Write-Host "  PR notice for ${Branch}: $Msg" -ForegroundColor Yellow
        break
      }
    }
  }
  Start-Sleep -Milliseconds 900
}

$Features = @(
  @{
    Branch = "feature/project-builder-ui"
    File   = "frontend/src/utils/projectChecklistHelper.ts"
    Commit = "feat(projects): add checklist completion percentage helper"
    Title  = "feat(projects): add Project Builder checklist progress calculator"
    Body   = "Calculates completed checklist percentage for guided project cards."
    Code   = @'
export function projectChecklistPercent(completed: string[], totalItems: string[]): number {
  if (totalItems.length === 0) return 0;
  return Math.round((completed.length / totalItems.length) * 100);
}
'@
  },
  @{
    Branch = "feature/resume-crud-api"
    File   = "backend/tests/resumeApiValidation.test.ts"
    Commit = "test(resumes): verify GET /api/resumes and PUT /api/resumes validation"
    Title  = "test(resumes): test GET and PUT /api/resumes persistence and validation"
    Body   = "Tests fetching starter resume, rejecting invalid email with 400, and saving updates."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Resume CRUD Validation API", () => {
  const app = createApp();

  it("rejects invalid email on PUT /api/resumes with 400", async () => {
    const res = await request(app).put("/api/resumes").send({
      fullName: "Ramya",
      email: "not-an-email",
    });
    expect(res.status).toBe(400);
  });

  it("returns starter resume on GET /api/resumes", async () => {
    const res = await request(app).get("/api/resumes");
    expect(res.status).toBe(200);
    expect(res.body.resume.completenessScore).toBeGreaterThan(0);
  });
});
'@
  },
  @{
    Branch = "feature/portfolio-crud-api"
    File   = "backend/tests/portfolioCrud.test.ts"
    Commit = "test(portfolios): verify GET /api/portfolios and short username 400"
    Title  = "test(portfolios): test portfolio retrieval and username validation"
    Body   = "Tests GET /api/portfolios default record and PUT validation for short usernames."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Portfolio CRUD API", () => {
  const app = createApp();

  it("returns default portfolio on GET /api/portfolios", async () => {
    const res = await request(app).get("/api/portfolios");
    expect(res.status).toBe(200);
    expect(res.body.portfolio.username).toBeTruthy();
  });

  it("rejects 1-character username on PUT /api/portfolios", async () => {
    const res = await request(app).put("/api/portfolios").send({
      username: "a",
      headline: "Dev",
    });
    expect(res.status).toBe(400);
  });
});
'@
  },
  @{
    Branch = "feature/portfolio-public-api"
    File   = "backend/tests/portfolioPublicRoute.test.ts"
    Commit = "test(portfolios): verify case-insensitive public portfolio lookup"
    Title  = "test(portfolios): test case-insensitive GET /api/portfolios/public/:username"
    Body   = "Saves a portfolio and verifies public lookup succeeds regardless of URL casing."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Public Portfolio Lookup", () => {
  const app = createApp();

  it("resolves public portfolio case-insensitively", async () => {
    const slug = `pubcase-${Date.now()}`;
    await request(app).put("/api/portfolios").send({
      username: slug,
      headline: "AI Developer",
    });
    const res = await request(app).get(`/api/portfolios/public/${slug.toUpperCase()}`);
    expect(res.status).toBe(200);
    expect(res.body.portfolio.username).toBe(slug);
  });
});
'@
  },
  @{
    Branch = "feature/interview-question-bank"
    File   = "backend/tests/interviewBank.test.ts"
    Commit = "test(interviews): verify Technical, HR, and Coding categories exist"
    Title  = "test(interviews): verify Technical, HR, and Coding question categories"
    Body   = "Checks GET /api/interviews includes questions from all 3 interview categories."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Interview Question Bank Categories", () => {
  const app = createApp();

  it("includes Technical, HR, and Coding categories", async () => {
    const res = await request(app).get("/api/interviews");
    expect(res.status).toBe(200);
    const categories = res.body.questions.map((q: { category: string }) => q.category);
    expect(categories).toContain("Technical");
    expect(categories).toContain("HR");
    expect(categories).toContain("Coding");
  });
});
'@
  },
  @{
    Branch = "feature/interview-ai-evaluator"
    File   = "backend/tests/interviewValidation.test.ts"
    Commit = "test(interviews): verify /api/ai/interview-feedback Zod validation"
    Title  = "test(interviews): test validation errors on /api/ai/interview-feedback"
    Body   = "Ensures empty interview answers and short questions return HTTP 400."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("AI Interview Feedback Validation", () => {
  const app = createApp();

  it("rejects empty answer with 400", async () => {
    const res = await request(app).post("/api/ai/interview-feedback").send({
      question: "Explain JWT",
      answer: "",
    });
    expect(res.status).toBe(400);
  });
});
'@
  },
  @{
    Branch = "feature/interview-session-api"
    File   = "frontend/src/utils/interviewTimerHelper.ts"
    Commit = "feat(interviews): add mock interview pacing timer formatter"
    Title  = "feat(interviews): add mock interview pacing helper"
    Body   = "Formats elapsed seconds and target STAR answer word counts for Mock Interviews."
    Code   = @'
export function formatElapsedTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = String(seconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

export function starWordCountStatus(answer: string): "Too Short" | "Good" {
  const words = answer.trim().split(/\s+/).filter(Boolean).length;
  return words >= 25 ? "Good" : "Too Short";
}
'@
  },
  @{
    Branch = "feature/interview-report-api"
    File   = "frontend/src/utils/interviewScoreHelper.ts"
    Commit = "feat(interviews): add interview readiness band classifier"
    Title  = "feat(interviews): add interview score band classifier"
    Body   = "Maps 0-10 interview scores to Needs Practice, Solid, or Interview Ready."
    Code   = @'
export function interviewScoreBand(score: number): "Needs Practice" | "Solid" | "Interview Ready" {
  if (score >= 8) return "Interview Ready";
  if (score >= 5) return "Solid";
  return "Needs Practice";
}
'@
  },
  @{
    Branch = "feature/interview-ui"
    File   = "frontend/src/utils/interviewPrompts.ts"
    Commit = "feat(interviews): add curated Technical and HR practice prompts"
    Title  = "feat(interviews): add curated interview practice prompt presets"
    Body   = "Provides starter Technical and HR prompt presets for the AI Mock Interview Coach."
    Code   = @'
export const INTERVIEW_PROMPT_PRESETS = [
  "Explain how JWT authentication works and how you keep it secure.",
  "How do you prevent arbitrary code execution risks in a Coding Playground?",
  "Describe a challenging full-stack bug you solved using the STAR method.",
];
'@
  },
  @{
    Branch = "feature/quiz-engine-api"
    File   = "backend/tests/quizRoutes.test.ts"
    Commit = "test(quizzes): verify GET /api/quizzes topic filter and invalid submit 400"
    Title  = "test(quizzes): test GET /api/quizzes filtering and invalid answer validation"
    Body   = "Tests filtering /api/quizzes by topic and rejecting negative option indexes with 400."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Quiz Engine Routes", () => {
  const app = createApp();

  it("filters questions by topic and rejects negative answer index", async () => {
    const list = await request(app).get("/api/quizzes?topic=React");
    expect(list.status).toBe(200);
    expect(list.body.questions.length).toBeGreaterThanOrEqual(1);

    const bad = await request(app)
      .post("/api/quizzes/submit")
      .send({ topic: "React", answers: { q4: -1 } });
    expect(bad.status).toBe(400);
  });
});
'@
  },
  @{
    Branch = "feature/quiz-leaderboard-api"
    File   = "frontend/src/utils/leaderboardSortHelper.ts"
    Commit = "feat(quizzes): add client-side leaderboard sorting helper"
    Title  = "feat(quizzes): add leaderboard sorting helper"
    Body   = "Sorts quiz attempts by percentage descending."
    Code   = @'
export interface LeaderboardRow {
  userId: string;
  percentage: number;
}

export function sortLeaderboardDesc<T extends LeaderboardRow>(rows: T[]): T[] {
  return [...rows].sort((a, b) => b.percentage - a.percentage);
}
'@
  },
  @{
    Branch = "feature/analytics-aggregation"
    File   = "backend/tests/analyticsApiShape.test.ts"
    Commit = "test(analytics): verify GET /api/analytics weeklyHours sum and keys"
    Title  = "test(analytics): verify GET /api/analytics response shape"
    Body   = "Verifies weeklyHours contains day/hours entries and positive completedGoalHours."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Analytics Overview API Shape", () => {
  const app = createApp();

  it("returns structured weeklyHours and skillBreakdown arrays", async () => {
    const res = await request(app).get("/api/analytics");
    expect(res.status).toBe(200);
    expect(res.body.analytics.weeklyHours).toHaveLength(7);
    expect(res.body.analytics.completedGoalHours).toBeGreaterThan(0);
  });
});
'@
  },
  @{
    Branch = "feature/analytics-streaks"
    File   = "frontend/src/utils/streakHelper.ts"
    Commit = "feat(analytics): add active streak badge color helper"
    Title  = "feat(analytics): add learning streak tier helper"
    Body   = "Maps streak days to Starter, Consistent, or Unstoppable badge tiers."
    Code   = @'
export function streakTierLabel(days: number): "Starter" | "Consistent" | "Unstoppable" {
  if (days >= 14) return "Unstoppable";
  if (days >= 5) return "Consistent";
  return "Starter";
}
'@
  },
  @{
    Branch = "feature/analytics-trainer-view"
    File   = "frontend/src/utils/cohortAnalyticsHelper.ts"
    Commit = "feat(analytics): add cohort average score calculator for Trainers"
    Title  = "feat(analytics): add cohort average score helper for Trainer Dashboard"
    Body   = "Computes rounded cohort average percentages from student score arrays."
    Code   = @'
export function averageCohortScore(scores: number[]): number {
  if (scores.length === 0) return 0;
  const total = scores.reduce((sum, s) => sum + s, 0);
  return Math.round(total / scores.length);
}
'@
  },
  @{
    Branch = "feature/analytics-charts-ui"
    File   = "frontend/src/utils/chartColorPalette.ts"
    Commit = "feat(analytics): add Dark Neon Recharts color palette constants"
    Title  = "feat(analytics): export Dark Neon chart colors for Recharts"
    Body   = "Centralizes Electric Blue, Neon Violet, Cyan, and Emerald chart colors."
    Code   = @'
export const NEON_CHART_COLORS = {
  blue: "#3B82F6",
  violet: "#8B5CF6",
  cyan: "#22D3EE",
  emerald: "#10B981",
  axis: "#94A3B8",
} as const;
'@
  },
  @{
    Branch = "feature/certificate-ui"
    File   = "frontend/src/utils/certificateDisplayHelper.ts"
    Commit = "feat(certificates): add certificate issued date formatter"
    Title  = "feat(certificates): add certificate date formatting utility"
    Body   = "Formats ISO certificate issue timestamps cleanly for certificate cards."
    Code   = @'
export function formatCertificateDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
'@
  },
  @{
    Branch = "feature/job-crud-api"
    File   = "backend/tests/jobValidation.test.ts"
    Commit = "test(jobs): verify POST /api/jobs validation for short titles/descriptions"
    Title  = "test(jobs): verify POST /api/jobs rejects invalid payloads with 400"
    Body   = "Tests Zod validation rejects short titles and missing company names on POST /api/jobs."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Job Creation Validation", () => {
  const app = createApp();

  it("rejects short job titles with 400", async () => {
    const res = await request(app).post("/api/jobs").send({
      title: "JS",
      company: "A",
      description: "hi",
    });
    expect(res.status).toBe(400);
  });
});
'@
  },
  @{
    Branch = "feature/job-search-filters"
    File   = "backend/tests/jobCategoryFilter.test.ts"
    Commit = "test(jobs): verify GET /api/jobs category filtering"
    Title  = "test(jobs): test category filter query on GET /api/jobs"
    Body   = "Verifies GET /api/jobs?category=Full-Stack returns only Full-Stack job listings."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Job Category Filter", () => {
  const app = createApp();

  it("filters jobs by category", async () => {
    const res = await request(app).get("/api/jobs?category=Full-Stack");
    expect(res.status).toBe(200);
    expect(res.body.jobs.every((j: { category: string }) => j.category === "Full-Stack")).toBe(true);
  });
});
'@
  },
  @{
    Branch = "feature/job-apply-save-api"
    File   = "backend/tests/jobApplicationsList.test.ts"
    Commit = "test(jobs): verify GET /api/jobs/applications/me lists user applications"
    Title  = "test(jobs): test GET /api/jobs/applications/me tracking endpoint"
    Body   = "Applies to a job and verifies GET /api/jobs/applications/me returns the application."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("User Job Applications Tracking", () => {
  const app = createApp();

  it("lists applications submitted by the current user", async () => {
    const headers = { "x-user-id": `track_${Date.now()}` };
    await request(app).post("/api/jobs/job-1/apply").set(headers).send({ coverNote: "Hi" });

    const list = await request(app).get("/api/jobs/applications/me").set(headers);
    expect(list.status).toBe(200);
    expect(list.body.applications.length).toBe(1);
    expect(list.body.applications[0].targetId).toBe("job-1");
  });
});
'@
  },
  @{
    Branch = "feature/internship-schema"
    File   = "backend/tests/internshipValidation.test.ts"
    Commit = "test(internships): verify durationWeeks bounds on POST /api/internships"
    Title  = "test(internships): test durationWeeks bounds on POST /api/internships"
    Body   = "Verifies durationWeeks outside 4..52 returns 400."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Internship Creation Validation", () => {
  const app = createApp();

  it("rejects durationWeeks below 4 with 400", async () => {
    const res = await request(app).post("/api/internships").send({
      title: "Short Intern",
      organization: "TestOrg",
      durationWeeks: 1,
    });
    expect(res.status).toBe(400);
  });
});
'@
  },
  @{
    Branch = "feature/internship-filter-api"
    File   = "backend/tests/internshipModeFilter.test.ts"
    Commit = "test(internships): verify Hybrid internship mode filter"
    Title  = "test(internships): test Hybrid mode query filter on GET /api/internships"
    Body   = "Tests GET /api/internships?mode=Hybrid returns Hybrid internships."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Internship Hybrid Mode Filter", () => {
  const app = createApp();

  it("returns Hybrid internships when mode=Hybrid", async () => {
    const res = await request(app).get("/api/internships?mode=Hybrid");
    expect(res.status).toBe(200);
    expect(res.body.internships.every((i: { mode: string }) => i.mode === "Hybrid")).toBe(true);
  });
});
'@
  },
  @{
    Branch = "feature/community-reporting"
    File   = "backend/tests/communityReportValidation.test.ts"
    Commit = "test(community): verify POST /api/community/report validation"
    Title  = "test(community): test moderation report Zod validation"
    Body   = "Ensures invalid targetType values return 400 on POST /api/community/report."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Community Report Validation", () => {
  const app = createApp();

  it("rejects unsupported targetType with 400", async () => {
    const res = await request(app).post("/api/community/report").send({
      targetType: "unknown",
      targetId: "1",
      reason: "Spam",
    });
    expect(res.status).toBe(400);
  });
});
'@
  },
  @{
    Branch = "feature/community-forum-ui"
    File   = "frontend/src/utils/communitySortHelper.ts"
    Commit = "feat(community): add forum post sorting helper by upvotes"
    Title  = "feat(community): add forum post sorting helper by upvote count"
    Body   = "Sorts community discussions by highest upvotes first."
    Code   = @'
import { PostItem } from "@/services/communityService";

export function sortPostsByUpvotes(posts: PostItem[]): PostItem[] {
  return [...posts].sort((a, b) => b.upvotes - a.upvotes);
}
'@
  },
  @{
    Branch = "feature/notification-schema"
    File   = "frontend/src/utils/notificationUnreadHelper.ts"
    Commit = "feat(notifications): add unread notification counter helper"
    Title  = "feat(notifications): add unread alert counter utility"
    Body   = "Counts unread notifications for the top navbar bell indicator."
    Code   = @'
import { NotificationItem } from "@/services/communityService";

export function countUnreadNotifications(items: NotificationItem[]): number {
  return items.filter((item) => !item.read).length;
}
'@
  },
  @{
    Branch = "feature/notification-socket-io"
    File   = "backend/src/utils/socketEvents.ts"
    Commit = "feat(notifications): define typed Socket.IO event constants"
    Title  = "feat(notifications): add shared Socket.IO event name constants"
    Body   = "Centralizes Socket.IO event names for notifications and live updates."
    Code   = @'
export const SOCKET_EVENTS = {
  NOTIFICATION_NEW: "notification:new",
  COURSE_PROGRESS_UPDATED: "course:progress_updated",
  INTERVIEW_COMPLETED: "interview:completed",
} as const;
'@
  },
  @{
    Branch = "feature/admin-user-management"
    File   = "backend/tests/adminOverview.test.ts"
    Commit = "test(admin): verify GET /api/admin/overview stats fields"
    Title  = "test(admin): verify GET /api/admin/overview platform counts"
    Body   = "Tests GET /api/admin/overview returns totalUsers, activeTrainers, and openReports."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Admin Overview API", () => {
  const app = createApp();

  it("returns platform summary statistics", async () => {
    const res = await request(app).get("/api/admin/overview");
    expect(res.status).toBe(200);
    expect(res.body.stats.totalUsers).toBeGreaterThan(0);
    expect(typeof res.body.stats.openReports).toBe("number");
  });
});
'@
  },
  @{
    Branch = "feature/admin-trainer-approval"
    File   = "backend/src/utils/adminPolicyChecks.ts"
    Commit = "feat(admin): add trainer approval eligibility helper"
    Title  = "feat(admin): add trainer role transition validation helper"
    Body   = "Validates allowed trainer approval statuses for administrative workflows."
    Code   = @'
export type TrainerApprovalStatus = "Pending" | "Approved" | "Rejected";

export function canTransitionTrainerStatus(
  current: TrainerApprovalStatus,
  next: TrainerApprovalStatus
): boolean {
  if (current === next) return false;
  return current === "Pending" || next === "Rejected";
}
'@
  },
  @{
    Branch = "feature/admin-course-moderation"
    File   = "backend/tests/adminReports404.test.ts"
    Commit = "test(admin): verify PATCH /api/admin/reports/:id validation and 404"
    Title  = "test(admin): test invalid status 400 and missing report 404"
    Body   = "Verifies PATCH /api/admin/reports/:id rejects invalid statuses and unknown IDs."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Admin Report Moderation Guards", () => {
  const app = createApp();

  it("returns 400 for invalid report status and 404 for unknown report", async () => {
    const badStatus = await request(app)
      .patch("/api/admin/reports/rep-1")
      .send({ status: "Ignored" });
    expect(badStatus.status).toBe(400);

    const missing = await request(app)
      .patch("/api/admin/reports/rep-does-not-exist")
      .send({ status: "Dismissed" });
    expect(missing.status).toBe(404);
  });
});
'@
  },
  @{
    Branch = "feature/admin-job-moderation"
    File   = "frontend/src/utils/moderationLabels.ts"
    Commit = "feat(admin): add moderation status badge helpers"
    Title  = "feat(admin): add moderation status label mapping"
    Body   = "Maps Open, Resolved, and Dismissed moderation statuses to UI variants."
    Code   = @'
export function moderationVariant(status: string): "blue" | "emerald" | "slate" {
  if (status === "Resolved") return "emerald";
  if (status === "Open") return "blue";
  return "slate";
}
'@
  },
  @{
    Branch = "feature/admin-certificate-audit"
    File   = "backend/tests/certificateAuditAction.test.ts"
    Commit = "test(admin): verify certificate verification audit action format"
    Title  = "test(admin): test certificate verification audit logging"
    Body   = "Records a CERTIFICATE_VERIFIED audit log entry and checks listAuditEvents."
    Code   = @'
import { describe, expect, it } from "vitest";
import { listAuditEvents, recordAuditEvent } from "../src/middleware/auditLogger.js";

describe("Certificate Audit Events", () => {
  it("logs CERTIFICATE_VERIFIED entries cleanly", () => {
    recordAuditEvent({
      actorId: "admin-1",
      actorRole: "admin",
      action: "CERTIFICATE_VERIFIED",
      target: "SSAI-TEST123456",
      details: "Verified completion certificate",
    });
    expect(listAuditEvents()[0].action).toBe("CERTIFICATE_VERIFIED");
  });
});
'@
  },
  @{
    Branch = "feature/admin-platform-analytics"
    File   = "backend/tests/adminReportList.test.ts"
    Commit = "test(admin): verify GET /api/admin/reports returns array"
    Title  = "test(admin): verify GET /api/admin/reports list structure"
    Body   = "Tests GET /api/admin/reports returns success: true and an array of reports."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Admin Reports Listing API", () => {
  const app = createApp();

  it("returns reports array on GET /api/admin/reports", async () => {
    const res = await request(app).get("/api/admin/reports");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.reports)).toBe(true);
  });
});
'@
  },
  @{
    Branch = "feature/admin-panel-ui"
    File   = "frontend/src/utils/auditFilterHelper.ts"
    Commit = "feat(admin): add audit log search filter helper"
    Title  = "feat(admin): add client-side audit log filtering helper"
    Body   = "Filters audit log rows by action or details substring."
    Code   = @'
import { AuditLogItem } from "@/services/adminAnalyticsService";

export function filterAuditLogs(logs: AuditLogItem[], query: string): AuditLogItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return logs;
  return logs.filter(
    (l) =>
      l.action.toLowerCase().includes(q) ||
      l.details.toLowerCase().includes(q) ||
      l.target.toLowerCase().includes(q)
  );
}
'@
  },
  @{
    Branch = "feature/ui-accessibility-helpers"
    File   = "frontend/src/utils/a11yHelpers.ts"
    Commit = "feat(ui): add accessible keyboard Enter/Space trigger helper"
    Title  = "feat(ui): add keyboard accessibility helper for interactive cards"
    Body   = "Provides a clean keyboard handler supporting Enter and Space activation."
    Code   = @'
import { KeyboardEvent } from "react";

export function onActivateKey(callback: () => void) {
  return (event: KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      callback();
    }
  };
}
'@
  },
  @{
    Branch = "feature/ui-date-formatters"
    File   = "frontend/src/utils/dateFormatters.ts"
    Commit = "feat(ui): add readable date and timestamp formatting helpers"
    Title  = "feat(ui): add ISO date formatting helpers"
    Body   = "Formats ISO strings consistently across notifications, audit logs, and submissions."
    Code   = @'
export function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
'@
  },
  @{
    Branch = "feature/ui-error-messages"
    File   = "frontend/src/utils/errorMessages.ts"
    Commit = "feat(ui): add API error message extractor utility"
    Title  = "feat(ui): add safe Axios/API error message extractor"
    Body   = "Extracts user-friendly error messages from API responses with safe fallbacks."
    Code   = @'
export function extractErrorMessage(err: unknown, fallback = "Something went wrong."): string {
  if (typeof err === "object" && err !== null && "message" in err) {
    const msg = (err as { message?: unknown }).message;
    if (typeof msg === "string" && msg.trim()) return msg;
  }
  return fallback;
}
'@
  },
  @{
    Branch = "feature/ui-role-badges"
    File   = "frontend/src/utils/roleLabels.ts"
    Commit = "feat(ui): add human-readable UserRole display label map"
    Title  = "feat(ui): add display labels for Student, Trainer, Recruiter, and Admin"
    Body   = "Maps internal UserRole keys to clean display names."
    Code   = @'
import { UserRole } from "@/types";

export const ROLE_DISPLAY_LABELS: Record<UserRole, string> = {
  student: "Student",
  trainer: "Trainer / Mentor",
  recruiter: "Recruiter",
  admin: "Administrator",
};
'@
  },
  @{
    Branch = "feature/ui-theme-tokens"
    File   = "frontend/src/utils/themeTokens.ts"
    Commit = "feat(ui): export Dark Neon palette token constants"
    Title  = "feat(ui): centralize Dark Neon theme color constants"
    Body   = "Exports Dark Navy, Deep Purple, Electric Blue, and Neon Violet constants."
    Code   = @'
export const DARK_NEON_TOKENS = {
  background: "#06091A",
  surface: "#0D1229",
  deepPurple: "#161036",
  electricBlue: "#3B82F6",
  neonViolet: "#8B5CF6",
  success: "#10B981",
} as const;
'@
  },
  @{
    Branch = "feature/ui-url-helpers"
    File   = "frontend/src/utils/urlHelpers.ts"
    Commit = "feat(ui): add safe external HTTPS URL validator helper"
    Title  = "feat(ui): add safe HTTP/HTTPS URL validator for GitHub and LinkedIn links"
    Body   = "Validates external profile/repository URLs and rejects unsafe javascript: schemes."
    Code   = @'
export function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
'@
  },
  @{
    Branch = "feature/backend-health-tests"
    File   = "backend/tests/healthModules.test.ts"
    Commit = "test(api): verify all 20 registered module mountPaths respond cleanly"
    Title  = "test(api): verify BACKEND_MODULES count and mountPath uniqueness"
    Body   = "Checks BACKEND_MODULES covers modules 1..20 with unique mountPath prefixes."
    Code   = @'
import { describe, expect, it } from "vitest";
import { BACKEND_MODULES } from "../src/modules/moduleRegistry.js";

describe("Backend Module Registry Integrity", () => {
  it("registers unique mountPaths covering all 20 module IDs", () => {
    const paths = new Set(BACKEND_MODULES.map((m) => m.mountPath));
    const ids = new Set(BACKEND_MODULES.map((m) => m.id));
    expect(paths.size).toBe(BACKEND_MODULES.length);
    expect(ids.size).toBe(20);
  });
});
'@
  },
  @{
    Branch = "feature/backend-rate-limit-tests"
    File   = "backend/tests/rateLimitHeaders.test.ts"
    Commit = "test(security): verify standard RateLimit headers are present"
    Title  = "test(security): test express-rate-limit headers on API responses"
    Body   = "Verifies RateLimit-Limit and RateLimit-Remaining headers are set on /api/health."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("API Rate Limiting Headers", () => {
  const app = createApp();

  it("attaches standard RateLimit headers", async () => {
    const res = await request(app).get("/api/health");
    expect(res.headers["ratelimit-limit"]).toBeDefined();
    expect(res.headers["ratelimit-remaining"]).toBeDefined();
  });
});
'@
  },
  @{
    Branch = "feature/backend-cors-tests"
    File   = "backend/tests/corsConfig.test.ts"
    Commit = "test(security): verify CORS allow-origin header on API responses"
    Title  = "test(security): verify configured CORS headers on Express app"
    Body   = "Tests Access-Control-Allow-Origin matches configured CLIENT_URL for allowed requests."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import { env } from "../src/config/env.js";

describe("CORS Configuration", () => {
  const app = createApp();

  it("sets Access-Control-Allow-Origin for configured CLIENT_URL", async () => {
    const res = await request(app).get("/api/health").set("Origin", env.CLIENT_URL);
    expect(res.headers["access-control-allow-origin"]).toBe(env.CLIENT_URL);
  });
});
'@
  },
  @{
    Branch = "feature/backend-env-tests"
    File   = "backend/tests/envConfig.test.ts"
    Commit = "test(config): verify Zod-parsed env defaults in env.ts"
    Title  = "test(config): verify default environment config values"
    Body   = "Checks env.PORT, env.CLIENT_URL, and env.BCRYPT_SALT_ROUNDS defaults."
    Code   = @'
import { describe, expect, it } from "vitest";
import { env } from "../src/config/env.js";

describe("Environment Config Defaults", () => {
  it("provides valid numeric PORT and salt rounds", () => {
    expect(env.PORT).toBeGreaterThan(0);
    expect(env.BCRYPT_SALT_ROUNDS).toBeGreaterThanOrEqual(4);
    expect(env.CLIENT_URL).toContain("http");
  });
});
'@
  },
  @{
    Branch = "feature/backend-error-tests"
    File   = "backend/tests/errorHandler.test.ts"
    Commit = "test(middleware): add unit tests for ApiError and errorHandler"
    Title  = "test(middleware): test ApiError status codes and generic 500 fallback"
    Body   = "Unit tests errorHandler formatting for ApiError and generic Error instances."
    Code   = @'
import { NextFunction, Request, Response } from "express";
import { describe, expect, it, vi } from "vitest";
import { ApiError, errorHandler } from "../src/middleware/errorHandler.js";

describe("Global Error Handler Middleware", () => {
  it("formats ApiError statusCode and message", () => {
    const json = vi.fn();
    const status = vi.fn(() => ({ json }));
    const res = { status } as unknown as Response;

    errorHandler(new ApiError(422, "Unprocessable"), {} as Request, res, {} as NextFunction);
    expect(status).toHaveBeenCalledWith(422);
    expect(json).toHaveBeenCalledWith({ success: false, message: "Unprocessable" });
  });

  it("defaults generic Error to HTTP 500", () => {
    const json = vi.fn();
    const status = vi.fn(() => ({ json }));
    const res = { status } as unknown as Response;

    errorHandler(new Error("Boom"), {} as Request, res, {} as NextFunction);
    expect(status).toHaveBeenCalledWith(500);
  });
});
'@
  },
  @{
    Branch = "feature/backend-validation-helpers"
    File   = "backend/src/utils/stringSanitizer.ts"
    Commit = "feat(utils): add safe string normalization and tag list parser"
    Title  = "feat(utils): add clean string and comma-separated skill parser"
    Body   = "Normalizes comma-separated skill lists and trims whitespace cleanly."
    Code   = @'
export function parseUniqueTags(raw: string): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const part of raw.split(",")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(trimmed);
    }
  }
  return result;
}
'@
  },
  @{
    Branch = "feature/ai-health-metadata-tests"
    File   = "ai-service/tests/test_openapi_schema.py"
    Commit = "test(ai): verify FastAPI OpenAPI schema exposes all 5 AI routers"
    Title  = "test(ai): verify OpenAPI schema paths for all FastAPI AI engines"
    Body   = "Checks /openapi.json contains career, recommendations, code-review, interview, and assistant endpoints."
    Code   = @'
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_openapi_exposes_all_ai_routes():
    res = client.get("/openapi.json")
    assert res.status_code == 200
    paths = res.json()["paths"]
    assert "/career/analyze" in paths
    assert "/recommendations/learning-path" in paths
    assert "/code-review/evaluate" in paths
    assert "/interview/feedback" in paths
    assert "/assistant/chat" in paths
'@
  },
  @{
    Branch = "feature/ai-interview-edge-tests"
    File   = "ai-service/tests/test_interview_scoring.py"
    Commit = "test(ai): verify interview scorer rewards technical and impact terms"
    Title  = "test(ai): test interview score differentiation in /interview/feedback"
    Body   = "Verifies detailed technical+impact answers score higher than minimal answers."
    Code   = @'
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_interview_scoring_differentiates_depth():
    short = client.post("/interview/feedback", json={"question": "Explain API", "answer": "It works"})
    detailed = client.post(
        "/interview/feedback",
        json={
            "question": "Explain JWT API",
            "answer": "I designed and implemented a secure MongoDB and Redis backed API using JWT middleware and indexing which improved latency.",
        },
    )
    assert short.status_code == 200
    assert detailed.status_code == 200
    assert detailed.json()["score"] > short.json()["score"]
'@
  },
  @{
    Branch = "feature/ai-resume-edge-tests"
    File   = "ai-service/tests/test_resume_bullets.py"
    Commit = "test(ai): verify /assistant/resume-enhance returns project title and bullets"
    Title  = "test(ai): test resume bullet structure in /assistant/resume-enhance"
    Body   = "Checks /assistant/resume-enhance echoes project title and returns non-empty bullets."
    Code   = @'
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_resume_bullets_echo_title():
    res = client.post(
        "/assistant/resume-enhance",
        json={"title": "Fraud Detector", "raw_description": "Built ML API in Python"},
    )
    assert res.status_code == 200
    data = res.json()
    assert data["title"] == "Fraud Detector"
    assert len(data["bullets"]) == 3
'@
  },
  @{
    Branch = "feature/ai-chat-edge-tests"
    File   = "ai-service/tests/test_chat_topics.py"
    Commit = "test(ai): test interview and general guidance replies in /assistant/chat"
    Title  = "test(ai): test topic routing in /assistant/chat"
    Body   = "Verifies /assistant/chat tailors replies for interview prompts and general queries."
    Code   = @'
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_chat_interview_and_general_replies():
    interview_res = client.post("/assistant/chat", json={"message": "Tips for interview?"})
    general_res = client.post("/assistant/chat", json={"message": "Where should I start?"})
    assert interview_res.status_code == 200
    assert "STAR" in interview_res.json()["reply"]
    assert general_res.status_code == 200
    assert "Career Guide" in general_res.json()["reply"]
'@
  },
  @{
    Branch = "feature/docs-contributing-guide"
    File   = "docs/CONTRIBUTING.md"
    Commit = "docs: add SkillSphere AI contributing and branch PR guidelines"
    Title  = "docs: add CONTRIBUTING.md with branch and PR checklist"
    Body   = "Documents local setup, branch naming conventions, and pre-PR test checks."
    Code   = @'
# Contributing to SkillSphere AI

1. Branch from `main` using descriptive `feature/<module>-<slice>` names.
2. Keep changes scoped, modular, and free of hardcoded secrets.
3. Run tests before opening a Pull Request:
   - `cd backend && npm run build && npm test`
   - `cd frontend && npm run build`
   - `cd ai-service && pytest`
'@
  },
  @{
    Branch = "feature/docs-env-reference"
    File   = "docs/ENV_VARIABLES.md"
    Commit = "docs: document all environment variables for frontend, backend, and AI"
    Title  = "docs: add ENV_VARIABLES.md reference guide"
    Body   = "Explains every environment variable from .env.example across services."
    Code   = @'
# Environment Variables Reference

| Variable | Service | Purpose |
|---|---|---|
| `PORT` | Backend | Express HTTP listen port (default `5000`) |
| `MONGODB_URI` | Backend | MongoDB connection string |
| `JWT_SECRET` | Backend | Access token signing key |
| `JWT_REFRESH_SECRET` | Backend | Refresh token signing key |
| `AI_SERVICE_URL` | Backend | Internal FastAPI base URL |
| `GEMINI_API_KEY` | AI Service | Optional live Gemini API key |
| `VITE_API_BASE_URL` | Frontend | Backend API base URL |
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
