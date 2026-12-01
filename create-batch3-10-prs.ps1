$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$Owner = "Ramyasree1725"
$Repo = "skillsphere-ai"
$BaseBranch = "main"

Write-Host "=== SkillSphere AI - Creating Batch 3 (10 More Real PRs) ===" -ForegroundColor Cyan

git checkout $BaseBranch | Out-Null
$dirty = git status --porcelain
if ($dirty) {
  git add create-batch3-10-prs.ps1 create-batch3-10-prs.bat
  git commit -m "chore: add batch 3 PR helper for remaining module tests and UI utils" | Out-Null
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
    Branch = "feature/assessment-tests"
    File   = "backend/tests/assessmentScoring.test.ts"
    Commit = "test(assessment): add unit tests for difficulty filters and skillLevel thresholds"
    Title  = "test(assessment): verify question difficulty filtering and skill level scoring"
    Body   = "Tests getQuestionsByFilter hiding answer keys and gradeSubmission returning Beginner/Advanced skillLevel."
    Code   = @'
import { describe, expect, it } from "vitest";
import {
  getQuestionsByFilter,
  gradeSubmission,
} from "../src/services/assessmentService.js";

describe("Assessment Service Scoring & Filtering", () => {
  it("filters questions by difficulty without exposing correctIndex", () => {
    const beginner = getQuestionsByFilter(undefined, "Beginner");
    expect(beginner.length).toBeGreaterThan(0);
    expect("correctIndex" in beginner[0]).toBe(false);
  });

  it("assigns Beginner skillLevel when answers are incorrect", () => {
    const res = gradeSubmission("u-assess-1", "TypeScript", { q1: 3 });
    expect(res.percentage).toBe(0);
    expect(res.skillLevel).toBe("Beginner");
  });
});
'@
  },
  @{
    Branch = "feature/resume-tests"
    File   = "backend/tests/resumeCompleteness.test.ts"
    Commit = "test(resumes): add unit tests for computeCompleteness and default resume"
    Title  = "test(resumes): test resume completeness scoring edge cases"
    Body   = "Verifies computeCompleteness returns partial scores for sparse resumes and 100 for complete profiles."
    Code   = @'
import { describe, expect, it } from "vitest";
import { computeCompleteness, getResume } from "../src/services/resumeService.js";

describe("Resume Completeness Calculator", () => {
  it("computes partial score when sections are missing", () => {
    const score = computeCompleteness({
      userId: "u-r1",
      template: "minimal-ats",
      fullName: "Ramya Sri",
      email: "ramya@skillsphere.ai",
      education: "",
      skills: ["React"],
      projects: [],
      certifications: [],
      experience: "",
    });
    expect(score).toBe(30);
  });

  it("returns default starter resume with 100 completeness", () => {
    const res = getResume("new-user-999");
    expect(res.completenessScore).toBe(100);
  });
});
'@
  },
  @{
    Branch = "feature/analytics-tests"
    File   = "backend/tests/analyticsAggregation.test.ts"
    Commit = "test(analytics): verify 7-day weekly study hours and skill breakdown"
    Title  = "test(analytics): verify weekly hours and goal metrics in analyticsService"
    Body   = "Tests getAnalyticsOverview returns 7 days of study hours and valid monthly goal metrics."
    Code   = @'
import { describe, expect, it } from "vitest";
import { getAnalyticsOverview } from "../src/services/analyticsService.js";

describe("Learning Analytics Service", () => {
  it("returns 7 weekly hours entries and positive goal targets", () => {
    const overview = getAnalyticsOverview();
    expect(overview.weeklyHours).toHaveLength(7);
    expect(overview.monthlyGoalHours).toBeGreaterThan(0);
    expect(overview.skillBreakdown.length).toBeGreaterThanOrEqual(3);
  });
});
'@
  },
  @{
    Branch = "feature/internship-tests"
    File   = "backend/tests/internshipFilters.test.ts"
    Commit = "test(internships): verify mode filter, creation, and duplicate apply guard"
    Title  = "test(internships): test internship filtering, creation, and duplicate apply 409"
    Body   = "Verifies GET /api/internships?mode=Remote, POST /api/internships, and 409 on duplicate application."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Internship Portal API", () => {
  const app = createApp();
  const headers = { "x-user-id": `intern_cand_${Date.now()}` };

  it("filters internships by Remote mode", async () => {
    const res = await request(app).get("/api/internships?mode=Remote");
    expect(res.status).toBe(200);
    expect(res.body.internships.every((i: { mode: string }) => i.mode === "Remote")).toBe(true);
  });

  it("creates an internship and blocks duplicate applications", async () => {
    const created = await request(app).post("/api/internships").send({
      title: "Backend Node.js Intern",
      organization: "SkillSphere Studio",
      mode: "Remote",
      durationWeeks: 12,
      skillsRequired: ["Node.js", "TypeScript"],
      stipend: "₹18,000 / month",
    });
    expect(created.status).toBe(201);

    const id = created.body.internship.id as string;
    const first = await request(app).post(`/api/internships/${id}/apply`).set(headers).send({});
    expect(first.status).toBe(201);

    const dup = await request(app).post(`/api/internships/${id}/apply`).set(headers).send({});
    expect(dup.status).toBe(409);
  });
});
'@
  },
  @{
    Branch = "feature/community-tests"
    File   = "backend/tests/communityModeration.test.ts"
    Commit = "test(community): verify post comments, content reporting, and 404 guards"
    Title  = "test(community): test comment creation, report submission, and 404 handling"
    Body   = "Covers POST /api/community/posts/:id/comments, POST /api/community/report, and 404 for unknown posts."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Community Comments & Reporting API", () => {
  const app = createApp();

  it("adds a comment to an existing post and submits a report", async () => {
    const commentRes = await request(app)
      .post("/api/community/posts/post-1/comments")
      .send({ body: "Rotate refresh tokens on every use!" });
    expect(commentRes.status).toBe(201);
    expect(commentRes.body.post.comments.length).toBeGreaterThanOrEqual(2);

    const reportRes = await request(app).post("/api/community/report").send({
      targetType: "post",
      targetId: "post-1",
      reason: "Off-topic spam check",
    });
    expect(reportRes.status).toBe(201);
    expect(reportRes.body.report.status).toBe("Open");
  });

  it("returns 404 when commenting on an unknown post", async () => {
    const res = await request(app)
      .post("/api/community/posts/unknown-post/comments")
      .send({ body: "Hello" });
    expect(res.status).toBe(404);
  });
});
'@
  },
  @{
    Branch = "feature/admin-content-reports"
    File   = "backend/tests/adminReports.test.ts"
    Commit = "test(admin): verify report resolution records an audit log entry"
    Title  = "test(admin): test moderation report resolution and audit trail logging"
    Body   = "Creates a moderation report, resolves it via PATCH /api/admin/reports/:id, and verifies audit log creation."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Admin Content Moderation & Audit Trail", () => {
  const app = createApp();

  it("resolves a moderation report and logs an audit entry", async () => {
    const created = await request(app).post("/api/community/report").send({
      targetType: "comment",
      targetId: "c-99",
      reason: "Test moderation flow",
    });
    const reportId = created.body.report.id as string;

    const resolved = await request(app)
      .patch(`/api/admin/reports/${reportId}`)
      .send({ status: "Resolved" });
    expect(resolved.status).toBe(200);
    expect(resolved.body.report.status).toBe("Resolved");

    const logs = await request(app).get("/api/admin/audit-logs");
    expect(logs.status).toBe(200);
    expect(logs.body.logs.some((l: { target: string }) => l.target === reportId)).toBe(true);
  });
});
'@
  },
  @{
    Branch = "feature/ai-career-gap-engine"
    File   = "ai-service/tests/test_career_edge_cases.py"
    Commit = "test(ai): test 100% readiness and unknown role fallback in career router"
    Title  = "test(ai): cover full readiness and unknown target role in /career/analyze"
    Body   = "Adds pytest edge-case tests when all MERN skills match and when an unmapped custom target role is queried."
    Code   = @'
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_career_full_readiness():
    res = client.post(
        "/career/analyze",
        json={
            "current_skills": [
                "HTML", "CSS", "JavaScript", "TypeScript",
                "React", "Node.js", "Express", "MongoDB", "Docker",
            ],
            "target_role": "MERN Stack Developer",
        },
    )
    assert res.status_code == 200
    assert res.json()["readiness_percent"] == 100
    assert res.json()["skill_gaps"] == []


def test_career_unknown_role_fallback():
    res = client.post(
        "/career/analyze",
        json={"current_skills": ["Git"], "target_role": "Cloud Security Architect"},
    )
    assert res.status_code == 200
    assert "Git" in res.json()["matched_skills"]
'@
  },
  @{
    Branch = "feature/coding-results-panel"
    File   = "frontend/src/components/common/ExecutionStatusPill.tsx"
    Commit = "feat(coding): add ExecutionStatusPill verdict badge component"
    Title  = "feat(coding): add ExecutionStatusPill component for sandbox verdicts"
    Body   = "Adds a reusable Dark Neon status pill for Accepted, Wrong Answer, Time Limit Exceeded, and Queued verdicts."
    Code   = @'
import { StatusBadge } from "./StatusBadge";

type Verdict = "Accepted" | "Wrong Answer" | "Time Limit Exceeded" | "Queued" | string;

export function ExecutionStatusPill({ status }: { status: Verdict }) {
  const variant =
    status === "Accepted"
      ? "emerald"
      : status === "Queued"
        ? "blue"
        : "violet";

  return <StatusBadge label={status} variant={variant} />;
}
'@
  },
  @{
    Branch = "feature/notification-center-ui"
    File   = "frontend/src/utils/notificationFormatter.ts"
    Commit = "feat(notifications): add notification label and category helper"
    Title  = "feat(notifications): add notification category formatter utility"
    Body   = "Provides uniform display labels for course, interview, job, community, and system notifications."
    Code   = @'
const TYPE_LABELS: Record<string, string> = {
  course: "Course Update",
  interview: "Interview Alert",
  job: "Job Opportunity",
  community: "Community Reply",
  system: "Platform Notice",
};

export function formatNotificationType(type: string): string {
  return TYPE_LABELS[type] ?? "Platform Notice";
}
'@
  },
  @{
    Branch = "feature/portfolio-templates-ui"
    File   = "frontend/src/utils/portfolioLinkBuilder.ts"
    Commit = "feat(portfolios): add public portfolio URL builder and slug sanitizer"
    Title  = "feat(portfolios): add portfolio slug sanitizer and public URL builder"
    Body   = "Adds pure TypeScript helpers to sanitize portfolio usernames and construct shareable public URLs."
    Code   = @'
export function sanitizePortfolioSlug(username: string): string {
  return username
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function buildPublicPortfolioUrl(username: string, origin = window.location.origin): string {
  const slug = sanitizePortfolioSlug(username) || "learner";
  return `${origin.replace(/\/$/, "")}/portfolio/${slug}`;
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
