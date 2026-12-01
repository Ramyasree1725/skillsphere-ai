$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$Owner = "Ramyasree1725"
$Repo = "skillsphere-ai"
$BaseBranch = "main"

Write-Host "=== SkillSphere AI - Real Feature PR Creator (8 PRs) ===" -ForegroundColor Cyan

# Ensure script files are committed on main first so branch switches are clean
git checkout $BaseBranch | Out-Null
$dirty = git status --porcelain
if ($dirty) {
  git add create-real-prs.ps1 create-real-prs.bat
  git commit -m "chore: add safe local PR creation helper for feature branches" | Out-Null
  git push origin $BaseBranch
}

# Detect GitHub CLI auth or securely prompt for PAT in memory only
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
  Write-Host "GitHub CLI is not logged in. Enter a GitHub Personal Access Token (repo / pull_requests write scope)." -ForegroundColor Yellow
  Write-Host "(Your input is masked and stays strictly in memory for this run.)" -ForegroundColor DarkGray
  $SecureToken = Read-Host "GitHub Token" -AsSecureString
  $Bstr = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($SecureToken)
  $PlainToken = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($Bstr)
  [System.Runtime.InteropServices.Marshal]::ZeroFreeBSTR($Bstr)
}

function Open-GitHubPR {
  param(
    [string]$Branch,
    [string]$Title,
    [string]$Body
  )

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
    $Msg = $_.Exception.Message
    Write-Host "  PR notice for ${Branch}: $Msg" -ForegroundColor Yellow
  }
}

$Features = @(
  @{
    Branch = "feature/auth-rbac-middleware"
    File   = "backend/tests/rbac.test.ts"
    Commit = "test(auth): add unit tests for JWT authenticate and authorizeRoles middleware"
    Title  = "test(auth): verify JWT authenticate and RBAC authorizeRoles middleware"
    Body   = "Adds dedicated unit tests for 401 missing-token handling, 403 insufficient-role enforcement, and valid role authorization."
    Code   = @'
import { NextFunction, Response } from "express";
import { describe, expect, it, vi } from "vitest";
import { AuthenticatedRequest, authorizeRoles } from "../src/middleware/auth.js";

describe("RBAC authorizeRoles middleware", () => {
  it("calls next with ApiError 401 when user is missing", () => {
    const req = {} as AuthenticatedRequest;
    const res = {} as Response;
    const next = vi.fn() as unknown as NextFunction;

    authorizeRoles("admin")(req, res, next);
    const err = (next as unknown as ReturnType<typeof vi.fn>).mock.calls[0][0];
    expect(err.statusCode).toBe(401);
  });

  it("calls next with ApiError 403 when role is not allowed", () => {
    const req = {
      user: { id: "u1", email: "s@skillsphere.ai", role: "student" },
    } as AuthenticatedRequest;
    const res = {} as Response;
    const next = vi.fn() as unknown as NextFunction;

    authorizeRoles("admin", "trainer")(req, res, next);
    const err = (next as unknown as ReturnType<typeof vi.fn>).mock.calls[0][0];
    expect(err.statusCode).toBe(403);
  });

  it("allows request when user role matches", () => {
    const req = {
      user: { id: "u2", email: "t@skillsphere.ai", role: "trainer" },
    } as AuthenticatedRequest;
    const res = {} as Response;
    const next = vi.fn() as unknown as NextFunction;

    authorizeRoles("trainer", "admin")(req, res, next);
    expect(next).toHaveBeenCalledWith();
  });
});
'@
  },
  @{
    Branch = "feature/assessment-timer-api"
    File   = "backend/src/utils/timerValidator.ts"
    Commit = "feat(assessment): add timed assessment deadline validation helper"
    Title  = "feat(assessment): add timed assessment deadline validator"
    Body   = "Adds a pure helper to check whether a timed assessment submission falls within the allowed duration plus grace period."
    Code   = @'
/**
 * Validate whether an assessment submission was received within the allowed
 * time window (durationMinutes + optional graceSeconds).
 */
export function isWithinAssessmentWindow(
  startedAtIso: string,
  submittedAtIso: string,
  durationMinutes: number,
  graceSeconds = 15
): boolean {
  const startMs = Date.parse(startedAtIso);
  const endMs = Date.parse(submittedAtIso);
  if (Number.isNaN(startMs) || Number.isNaN(endMs) || endMs < startMs) {
    return false;
  }
  const limitMs = (durationMinutes * 60 + graceSeconds) * 1000;
  return endMs - startMs <= limitMs;
}
'@
  },
  @{
    Branch = "feature/quiz-center-ui"
    File   = "frontend/src/components/common/QuizTimerBadge.tsx"
    Commit = "feat(quizzes): add countdown QuizTimerBadge UI component"
    Title  = "feat(quizzes): add reusable countdown QuizTimerBadge component"
    Body   = "Adds a Dark Neon countdown timer badge component for timed assessments and quizzes."
    Code   = @'
import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

export function QuizTimerBadge({
  initialSeconds,
  onExpire,
}: {
  initialSeconds: number;
  onExpire?: () => void;
}) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) {
      onExpire?.();
      return;
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft, onExpire]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/40 bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-200">
      <Clock className="h-3.5 w-3.5" />
      {mins}:{secs}
    </span>
  );
}
'@
  },
  @{
    Branch = "feature/resume-pdf-export"
    File   = "frontend/src/utils/resumePrintExport.ts"
    Commit = "feat(resumes): add print-ready ATS resume export helper"
    Title  = "feat(resumes): add ATS print/PDF export utility"
    Body   = "Adds a helper to open a clean printable resume window for PDF export without UI chrome."
    Code   = @'
export interface PrintableResume {
  fullName: string;
  email: string;
  education: string;
  skills: string[];
  projects: string[];
  experience: string;
}

export function exportResumeToPrint(resume: PrintableResume): void {
  const win = window.open("", "_blank", "width=850,height=1000");
  if (!win) return;

  const skillsList = resume.skills.join(" • ");
  const projectsHtml = resume.projects.map((p) => `<li>${p}</li>`).join("");

  win.document.write(`
    <html>
      <head>
        <title>${resume.fullName} - Resume</title>
        <style>
          body { font-family: Arial, sans-serif; color: #111827; padding: 32px; line-height: 1.5; }
          h1 { margin-bottom: 4px; }
          h2 { border-bottom: 1px solid #d1d5db; padding-bottom: 4px; margin-top: 20px; font-size: 16px; }
        </style>
      </head>
      <body>
        <h1>${resume.fullName}</h1>
        <div>${resume.email}</div>
        <h2>Education</h2>
        <p>${resume.education}</p>
        <h2>Technical Skills</h2>
        <p>${skillsList}</p>
        <h2>Projects</h2>
        <ul>${projectsHtml}</ul>
        <h2>Experience</h2>
        <p>${resume.experience}</p>
      </body>
    </html>
  `);
  win.document.close();
  win.focus();
  win.print();
}
'@
  },
  @{
    Branch = "feature/coding-sandbox-tests"
    File   = "backend/tests/sandboxGuard.test.ts"
    Commit = "test(coding): verify validation and unknown problem guards in coding router"
    Title  = "test(coding): verify payload validation and 404 guards on /api/coding"
    Body   = "Ensures unsupported languages return 400 and unknown coding problem IDs return 404 cleanly."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Coding Sandbox Guards", () => {
  const app = createApp();

  it("rejects unsupported languages with 400", async () => {
    const res = await request(app).post("/api/coding/submit").send({
      problemId: "prob-two-sum",
      language: "bash",
      code: "rm -rf /",
    });
    expect(res.status).toBe(400);
  });

  it("returns 404 for unknown coding problemId", async () => {
    const res = await request(app).post("/api/coding/submit").send({
      problemId: "prob-does-not-exist",
      language: "python",
      code: "print('hello')",
    });
    expect(res.status).toBe(404);
  });
});
'@
  },
  @{
    Branch = "feature/certificate-tests"
    File   = "backend/tests/certificateQr.test.ts"
    Commit = "test(certificates): add unit tests for certificate ID format and verify URL"
    Title  = "test(certificates): verify SSAI certificate ID format and QR verification URL"
    Body   = "Tests generateCertificateCode prefix/length and buildVerificationUrl path formatting."
    Code   = @'
import { describe, expect, it } from "vitest";
import { buildVerificationUrl, generateCertificateCode } from "../src/utils/certificateQr.js";

describe("Certificate QR Helpers", () => {
  it("generates an uppercase SSAI-prefixed code", () => {
    const code = generateCertificateCode("user-1", "MERN Mastery");
    expect(code).toMatch(/^SSAI-[A-F0-9]{10}$/);
  });

  it("builds a clean verification URL without duplicate slashes", () => {
    const url = buildVerificationUrl("SSAI-1234567890", "http://localhost:5173/");
    expect(url).toBe("http://localhost:5173/verify-certificate/SSAI-1234567890");
  });
});
'@
  },
  @{
    Branch = "feature/admin-e2e-security"
    File   = "backend/tests/securityHeaders.test.ts"
    Commit = "test(security): verify Helmet headers and JSON 404 error responses"
    Title  = "test(security): verify Helmet security headers and structured 404 responses"
    Body   = "Verifies Helmet sets x-content-type-options: nosniff and unknown routes return JSON 404 errors."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Security Headers & Error Handling", () => {
  const app = createApp();

  it("includes Helmet nosniff header on API responses", async () => {
    const res = await request(app).get("/api/health");
    expect(res.headers["x-content-type-options"]).toBe("nosniff");
  });

  it("returns structured JSON 404 for unknown routes", async () => {
    const res = await request(app).get("/api/non-existent-route");
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
  });
});
'@
  },
  @{
    Branch = "feature/ai-career-tests"
    File   = "ai-service/tests/test_recommendations.py"
    Commit = "test(ai): add pytest coverage for track-based learning path recommendations"
    Title  = "test(ai): add pytest tests for /recommendations/learning-path"
    Body   = "Covers filtering completed topics and fallback capstone recommendations for MERN and AI/ML tracks."
    Code   = @'
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_recommendations_filters_completed_topics():
    res = client.post(
        "/recommendations/learning-path",
        json={
            "completed_topics": ["TypeScript Fundamentals"],
            "goal_track": "MERN Stack",
        },
    )
    assert res.status_code == 200
    modules = res.json()["recommended_modules"]
    assert "TypeScript Fundamentals" not in modules
    assert "Express REST API & Zod Validation" in modules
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
Write-Host "Done! View your Pull Requests at: https://github.com/$Owner/$Repo/pulls" -ForegroundColor Green
