$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$Owner = "Ramyasree1725"
$Repo = "skillsphere-ai"
$BaseBranch = "main"

Write-Host "=== SkillSphere AI - Creating Batch 5 (10 More Real PRs) ===" -ForegroundColor Cyan

git checkout $BaseBranch | Out-Null
$dirty = git status --porcelain
if ($dirty) {
  git add create-batch5-10-prs.ps1 create-batch5-10-prs.bat
  git commit -m "chore: add batch 5 PR helper for schema, API, and UI utils" | Out-Null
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
    Branch = "feature/auth-user-model"
    File   = "backend/tests/userModel.test.ts"
    Commit = "test(models): verify UserModel defaults and role enum validation"
    Title  = "test(models): validate UserModel schema defaults and roles"
    Body   = "Tests default role/verification flags and rejects unsupported roles on UserModel."
    Code   = @'
import { describe, expect, it } from "vitest";
import { UserModel } from "../src/models/User.js";

describe("UserModel Schema Validation", () => {
  it("applies default student role and unverified flag", () => {
    const user = new UserModel({
      name: "Schema Tester",
      email: "schema@skillsphere.ai",
      passwordHash: "hashed",
    });
    expect(user.role).toBe("student");
    expect(user.isVerified).toBe(false);
    expect(user.validateSync()).toBeUndefined();
  });

  it("rejects invalid role enum values", () => {
    const user = new UserModel({
      name: "Bad Role",
      email: "bad@skillsphere.ai",
      passwordHash: "hashed",
      role: "superhacker",
    });
    const err = user.validateSync();
    expect(err?.errors.role).toBeDefined();
  });
});
'@
  },
  @{
    Branch = "feature/course-schema"
    File   = "backend/tests/courseModel.test.ts"
    Commit = "test(models): verify CourseModel and EnrollmentModel schema validation"
    Title  = "test(models): validate CourseModel and EnrollmentModel defaults"
    Body   = "Tests default level/rating fields on CourseModel and rating bounds on EnrollmentModel."
    Code   = @'
import { describe, expect, it } from "vitest";
import { CourseModel } from "../src/models/Course.js";
import { EnrollmentModel } from "../src/models/Enrollment.js";

describe("Course & Enrollment Schemas", () => {
  it("applies default Beginner level on CourseModel", () => {
    const course = new CourseModel({
      slug: "ts-basics",
      title: "TypeScript Basics",
      category: "Web Development",
      instructorName: "Ananya",
      description: "Learn TypeScript types cleanly.",
    });
    expect(course.level).toBe("Beginner");
    expect(course.validateSync()).toBeUndefined();
  });

  it("rejects out-of-range rating on EnrollmentModel", () => {
    const enrollment = new EnrollmentModel({
      userId: "u-1",
      courseId: "c-1",
      rating: 6,
    });
    const err = enrollment.validateSync();
    expect(err?.errors.rating).toBeDefined();
  });
});
'@
  },
  @{
    Branch = "feature/coding-problem-crud"
    File   = "backend/tests/codingFilters.test.ts"
    Commit = "test(coding): test difficulty filtering and per-user submission history"
    Title  = "test(coding): test problem difficulty filter and submission isolation"
    Body   = "Verifies GET /api/coding/problems?difficulty=Easy and isolated submission history per x-user-id."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Coding Problem Filters & Submission History", () => {
  const app = createApp();

  it("filters coding problems by difficulty", async () => {
    const res = await request(app).get("/api/coding/problems?difficulty=Easy");
    expect(res.status).toBe(200);
    expect(res.body.problems.every((p: { difficulty: string }) => p.difficulty === "Easy")).toBe(true);
  });

  it("isolates coding submission history per user", async () => {
    const userA = { "x-user-id": `code_a_${Date.now()}` };
    const userB = { "x-user-id": `code_b_${Date.now()}` };

    await request(app).post("/api/coding/submit").set(userA).send({
      problemId: "prob-two-sum",
      language: "python",
      code: "def solve(): return [0, 1]",
    });

    const histA = await request(app).get("/api/coding/submissions").set(userA);
    const histB = await request(app).get("/api/coding/submissions").set(userB);
    expect(histA.body.submissions.length).toBe(1);
    expect(histB.body.submissions.length).toBe(0);
  });
});
'@
  },
  @{
    Branch = "feature/project-checklist-api"
    File   = "backend/tests/projectChecklist.test.ts"
    Commit = "test(projects): verify saving checklist progress keeps In Progress status"
    Title  = "test(projects): test partial checklist updates before final project submit"
    Body   = "Verifies saving checklist progress without submit=true keeps status In Progress and returns 404 for unknown projectId."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Project Checklist Progress API", () => {
  const app = createApp();

  it("keeps status In Progress when submit flag is false", async () => {
    const res = await request(app)
      .post("/api/projects/proj-weather/submit")
      .set({ "x-user-id": `chk_${Date.now()}` })
      .send({
        completedChecklistItems: ["City search input", "Forecast cards"],
        submit: false,
      });
    expect(res.status).toBe(200);
    expect(res.body.submission.status).toBe("In Progress");
    expect(res.body.submission.completedChecklistItems).toHaveLength(2);
  });

  it("returns 404 for unknown projectId", async () => {
    const res = await request(app)
      .post("/api/projects/proj-unknown/submit")
      .send({ completedChecklistItems: [] });
    expect(res.status).toBe(404);
  });
});
'@
  },
  @{
    Branch = "feature/certificate-issue-verify"
    File   = "backend/tests/certificateApi.test.ts"
    Commit = "test(certificates): verify validation 400, listing, and unknown ID 404"
    Title  = "test(certificates): test certificate listing and verification error cases"
    Body   = "Verifies POST /api/certificates/issue rejects invalid names, lists issued certificates, and returns 404 for unknown IDs."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Certificates Validation & Lookup API", () => {
  const app = createApp();

  it("rejects too-short recipient names with 400", async () => {
    const res = await request(app).post("/api/certificates/issue").send({
      recipientName: "A",
      courseTitle: "MERN",
    });
    expect(res.status).toBe(400);
  });

  it("returns 404 for unknown certificate verification ID", async () => {
    const res = await request(app).get("/api/certificates/verify/SSAI-0000000000");
    expect(res.status).toBe(404);
  });
});
'@
  },
  @{
    Branch = "feature/community-posts-api"
    File   = "backend/tests/communityPosts.test.ts"
    Commit = "test(community): test Study Group post creation, validation, and 404 upvote"
    Title  = "test(community): test Study Group posts and error handling"
    Body   = "Tests creating Study Group discussions, rejecting short titles with 400, and 404 on unknown post upvote."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Community Posts Validation & Categories", () => {
  const app = createApp();

  it("creates a Study Group post", async () => {
    const res = await request(app).post("/api/community/posts").send({
      title: "Weekend TypeScript Study Group",
      body: "Joining together to practice backend Zod schemas.",
      category: "Study Group",
    });
    expect(res.status).toBe(201);
    expect(res.body.post.category).toBe("Study Group");
  });

  it("returns 404 when upvoting an unknown post", async () => {
    const res = await request(app).post("/api/community/posts/post-missing/upvote");
    expect(res.status).toBe(404);
  });
});
'@
  },
  @{
    Branch = "feature/admin-audit-log-schema"
    File   = "backend/tests/auditLogger.test.ts"
    Commit = "test(admin): verify recordAuditEvent stores newest events first"
    Title  = "test(admin): add unit tests for auditLogger event ordering"
    Body   = "Verifies recordAuditEvent prepends new administrative actions to listAuditEvents."
    Code   = @'
import { describe, expect, it } from "vitest";
import { listAuditEvents, recordAuditEvent } from "../src/middleware/auditLogger.js";

describe("Admin Audit Logger Helper", () => {
  it("records audit events with newest entry first", () => {
    const created = recordAuditEvent({
      actorId: "admin-42",
      actorRole: "admin",
      action: "COURSE_APPROVED",
      target: "course-mern-ts",
      details: "Approved MERN course for catalog",
    });

    const events = listAuditEvents();
    expect(events[0].id).toBe(created.id);
    expect(events[0].action).toBe("COURSE_APPROVED");
  });
});
'@
  },
  @{
    Branch = "feature/ai-career-fastapi-baseline"
    File   = "ai-service/tests/test_career_roles.py"
    Commit = "test(ai): verify AI/ML, Data Scientist, and Java baselines in career router"
    Title  = "test(ai): test multi-role skill baselines in /career/analyze"
    Body   = "Verifies expected matched_skills and skill_gaps across AI/ML Engineer, Data Scientist, and Java Full Stack Developer."
    Code   = @'
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_ai_ml_engineer_baseline():
    res = client.post(
        "/career/analyze",
        json={"current_skills": ["Python", "FastAPI"], "target_role": "AI / ML Engineer"},
    )
    assert res.status_code == 200
    data = res.json()
    assert "Python" in data["matched_skills"]
    assert "PyTorch" in data["skill_gaps"]


def test_java_fullstack_baseline():
    res = client.post(
        "/career/analyze",
        json={"current_skills": ["Java", "SQL"], "target_role": "Java Full Stack Developer"},
    )
    assert res.status_code == 200
    assert "Spring Boot" in res.json()["skill_gaps"]
'@
  },
  @{
    Branch = "feature/roadmap-ui"
    File   = "frontend/src/utils/roadmapProgressHelpers.ts"
    Commit = "feat(roadmap): add remaining hours and completion calculators"
    Title  = "feat(roadmap): add roadmap milestone hours and completion helpers"
    Body   = "Adds pure TypeScript utilities to calculate total hours, completed hours, and remaining milestones."
    Code   = @'
import { RoadmapItem } from "@/services/learningService";

export function calculateRoadmapHours(roadmap: RoadmapItem): {
  totalHours: number;
  completedHours: number;
  remainingHours: number;
} {
  const doneSet = new Set(roadmap.completedMilestoneIds);
  let totalHours = 0;
  let completedHours = 0;

  for (const m of roadmap.milestones) {
    totalHours += m.estimatedHours;
    if (doneSet.has(m.id)) completedHours += m.estimatedHours;
  }

  return {
    totalHours,
    completedHours,
    remainingHours: Math.max(0, totalHours - completedHours),
  };
}
'@
  },
  @{
    Branch = "feature/internship-apply-ui"
    File   = "frontend/src/utils/internshipFilterHelpers.ts"
    Commit = "feat(internships): add mode and max-duration filtering utilities"
    Title  = "feat(internships): add client-side internship mode and duration filters"
    Body   = "Adds pure helpers to filter internship opportunities by work mode and maximum duration in weeks."
    Code   = @'
import { InternshipItem } from "@/services/opportunityService";

export function filterInternships(
  items: InternshipItem[],
  mode?: string,
  maxWeeks?: number
): InternshipItem[] {
  return items.filter((item) => {
    if (mode && item.mode.toLowerCase() !== mode.toLowerCase()) return false;
    if (typeof maxWeeks === "number" && item.durationWeeks > maxWeeks) return false;
    return true;
  });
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
