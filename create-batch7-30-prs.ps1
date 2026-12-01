$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$Owner = "Ramyasree1725"
$Repo = "skillsphere-ai"
$BaseBranch = "main"

Write-Host "=== SkillSphere AI - Creating Batch 7 (30 More Real PRs) ===" -ForegroundColor Cyan

git checkout $BaseBranch | Out-Null
$dirty = git status --porcelain
if ($dirty) {
  git add create-batch7-30-prs.ps1 create-batch7-30-prs.bat
  git commit -m "chore: add batch 7 PR helper for 30 module tests and UI helpers" | Out-Null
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
  Start-Sleep -Milliseconds 350
}

$Features = @(
  @{
    Branch = "feature/auth-ui-pages"
    File   = "frontend/src/utils/authFormValidation.ts"
    Commit = "feat(auth): add client-side email and password validation helpers"
    Title  = "feat(auth): add client-side auth form validation utilities"
    Body   = "Adds pure validation helpers for email format and minimum password strength."
    Code   = @'
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validatePasswordStrength(password: string): string | null {
  if (password.length < 6) return "Password must be at least 6 characters.";
  return null;
}
'@
  },
  @{
    Branch = "feature/dashboard-trainer-overview"
    File   = "frontend/src/utils/trainerMetricsHelper.ts"
    Commit = "feat(dashboard): add trainer cohort rating and review metrics helper"
    Title  = "feat(dashboard): add trainer cohort metrics formatting helper"
    Body   = "Adds formatting helpers for trainer course ratings and pending evaluation badges."
    Code   = @'
export function formatCourseRating(avg: number, count: number): string {
  return `${avg.toFixed(1)} / 5 (${count} reviews)`;
}

export function pendingReviewLabel(pending: number): string {
  return pending === 0 ? "All caught up" : `${pending} pending reviews`;
}
'@
  },
  @{
    Branch = "feature/dashboard-recruiter-overview"
    File   = "frontend/src/utils/recruiterMetricsHelper.ts"
    Commit = "feat(dashboard): add recruiter shortlist conversion helper"
    Title  = "feat(dashboard): add recruiter hiring pipeline conversion calculator"
    Body   = "Computes shortlist conversion rates for the Recruiter Dashboard."
    Code   = @'
export function calculateShortlistRate(shortlisted: number, totalApplicants: number): number {
  if (totalApplicants <= 0) return 0;
  return Math.round((shortlisted / totalApplicants) * 100);
}
'@
  },
  @{
    Branch = "feature/dashboard-admin-overview"
    File   = "frontend/src/utils/adminMetricsHelper.ts"
    Commit = "feat(dashboard): add admin moderation status summary helper"
    Title  = "feat(dashboard): add admin moderation summary helper"
    Body   = "Formats open moderation report counts for the Admin Control Center."
    Code   = @'
export function moderationQueueStatus(openReports: number): "Healthy" | "Attention" {
  return openReports > 10 ? "Attention" : "Healthy";
}
'@
  },
  @{
    Branch = "feature/ai-career-gemini-client"
    File   = "ai-service/tests/test_llm_client.py"
    Commit = "test(ai): verify generate_with_gemini falls back cleanly without API key"
    Title  = "test(ai): test Gemini client fallback when GEMINI_API_KEY is unset"
    Body   = "Ensures generate_with_gemini returns None safely when no GEMINI_API_KEY is present."
    Code   = @'
import asyncio
from app.llm_client import generate_with_gemini


def test_gemini_returns_none_without_key(monkeypatch):
    monkeypatch.delenv("GEMINI_API_KEY", raising=False)
    result = asyncio.run(generate_with_gemini("Hello"))
    assert result is None
'@
  },
  @{
    Branch = "feature/ai-career-express-proxy"
    File   = "backend/tests/aiCareerProxy.test.ts"
    Commit = "test(ai): verify POST /api/ai/career-guide validation and fallback"
    Title  = "test(ai): test Express /api/ai/career-guide proxy and Zod validation"
    Body   = "Tests invalid targetRole rejection (400) and skill-gap readiness response (200)."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Express AI Career Guide Proxy", () => {
  const app = createApp();

  it("rejects too-short targetRole with 400", async () => {
    const res = await request(app).post("/api/ai/career-guide").send({
      targetRole: "A",
      currentSkills: ["React"],
    });
    expect(res.status).toBe(400);
  });

  it("returns skill gap analysis for valid requests", async () => {
    const res = await request(app).post("/api/ai/career-guide").send({
      targetRole: "MERN Stack Developer",
      currentSkills: ["React", "TypeScript"],
    });
    expect(res.status).toBe(200);
    expect(res.body.data.readiness_percent).toBeGreaterThan(0);
  });
});
'@
  },
  @{
    Branch = "feature/ai-career-ui"
    File   = "frontend/src/utils/skillGapChartHelper.ts"
    Commit = "feat(ai): add skill gap summary helper for AI Career Guide UI"
    Title  = "feat(ai): add skill gap ratio helper for AI Career Guide"
    Body   = "Calculates matched vs gap skill counts for UI visualizations."
    Code   = @'
export function summarizeSkillGap(matched: string[], gaps: string[]) {
  const total = matched.length + gaps.length;
  const percent = total === 0 ? 0 : Math.round((matched.length / total) * 100);
  return { matchedCount: matched.length, gapCount: gaps.length, percent };
}
'@
  },
  @{
    Branch = "feature/assessment-seed"
    File   = "backend/tests/assessmentBank.test.ts"
    Commit = "test(assessment): verify seeded QUESTION_BANK integrity and answer bounds"
    Title  = "test(assessment): validate seeded QUESTION_BANK options and correctIndex"
    Body   = "Ensures every seeded question has at least 2 options and a valid correctIndex."
    Code   = @'
import { describe, expect, it } from "vitest";
import { QUESTION_BANK } from "../src/services/assessmentService.js";

describe("Seeded Assessment Question Bank", () => {
  it("contains valid options and in-bounds correctIndex for every question", () => {
    expect(QUESTION_BANK.length).toBeGreaterThanOrEqual(4);
    for (const q of QUESTION_BANK) {
      expect(q.options.length).toBeGreaterThanOrEqual(2);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
    }
  });
});
'@
  },
  @{
    Branch = "feature/assessment-scoring"
    File   = "backend/tests/assessmentLevels.test.ts"
    Commit = "test(assessment): verify Advanced skillLevel threshold at 100% score"
    Title  = "test(assessment): test Advanced skillLevel classification"
    Body   = "Verifies gradeSubmission assigns Advanced skillLevel when all topic answers are correct."
    Code   = @'
import { describe, expect, it } from "vitest";
import { gradeSubmission } from "../src/services/assessmentService.js";

describe("Assessment SkillLevel Thresholds", () => {
  it("assigns Advanced skillLevel when score is >= 80%", () => {
    const res = gradeSubmission("u-adv", "MongoDB", { q3: 0 });
    expect(res.percentage).toBe(100);
    expect(res.skillLevel).toBe("Advanced");
  });
});
'@
  },
  @{
    Branch = "feature/assessment-ui"
    File   = "frontend/src/utils/assessmentOptionHelper.ts"
    Commit = "feat(assessment): add option label and answered count helpers"
    Title  = "feat(assessment): add MCQ option label and completion helpers"
    Body   = "Provides A/B/C/D option prefixes and answered-question counters for Assessment UI."
    Code   = @'
export function formatOptionLabel(index: number, text: string): string {
  const letter = String.fromCharCode(65 + index);
  return `${letter}. ${text}`;
}

export function countAnswered(answers: Record<string, number>): number {
  return Object.keys(answers).length;
}
'@
  },
  @{
    Branch = "feature/roadmap-schema"
    File   = "backend/tests/roadmapCatalog.test.ts"
    Commit = "test(roadmap): verify SEED_ROADMAPS unique slugs and milestone hours"
    Title  = "test(roadmap): validate SEED_ROADMAPS structure and positive hours"
    Body   = "Ensures all seeded roadmaps have unique slugs and positive estimatedHours."
    Code   = @'
import { describe, expect, it } from "vitest";
import { SEED_ROADMAPS } from "../src/services/learningService.js";

describe("Seeded Roadmaps Catalog", () => {
  it("has unique slugs and positive milestone hours", () => {
    const slugs = new Set(SEED_ROADMAPS.map((r) => r.slug));
    expect(slugs.size).toBe(SEED_ROADMAPS.length);
    for (const rm of SEED_ROADMAPS) {
      expect(rm.milestones.length).toBeGreaterThan(0);
      for (const m of rm.milestones) {
        expect(m.estimatedHours).toBeGreaterThan(0);
      }
    }
  });
});
'@
  },
  @{
    Branch = "feature/roadmap-templates"
    File   = "backend/tests/roadmapFilter.test.ts"
    Commit = "test(roadmap): verify GET /api/roadmaps returns MERN, AI/ML, and Java tracks"
    Title  = "test(roadmap): test GET /api/roadmaps returns all seeded career tracks"
    Body   = "Verifies GET /api/roadmaps returns mern-stack, ai-ml, and java-fullstack roadmaps."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Roadmap Templates Endpoint", () => {
  const app = createApp();

  it("lists MERN, AI/ML, and Java roadmaps", async () => {
    const res = await request(app).get("/api/roadmaps");
    expect(res.status).toBe(200);
    const slugs = res.body.roadmaps.map((r: { slug: string }) => r.slug);
    expect(slugs).toContain("mern-stack");
    expect(slugs).toContain("ai-ml");
    expect(slugs).toContain("java-fullstack");
  });
});
'@
  },
  @{
    Branch = "feature/roadmap-ai-recommender"
    File   = "ai-service/tests/test_recommendations_tracks.py"
    Commit = "test(ai): verify AI/ML, Java, and capstone fallback recommendations"
    Title  = "test(ai): test multi-track recommendations and capstone fallback"
    Body   = "Tests /recommendations/learning-path across AI/ML, Java Full Stack, and full-completion fallback."
    Code   = @'
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_ai_ml_track_recommendations():
    res = client.post(
        "/recommendations/learning-path",
        json={"completed_topics": [], "goal_track": "AI / ML"},
    )
    assert res.status_code == 200
    assert "FastAPI Microservices & Pydantic" in res.json()["recommended_modules"]


def test_completed_all_falls_back_to_capstone():
    res = client.post(
        "/recommendations/learning-path",
        json={
            "completed_topics": [
                "Spring Boot REST Controllers",
                "JPA & Relational Modeling",
                "React + TypeScript Integration",
            ],
            "goal_track": "Java Full Stack",
        },
    )
    assert res.status_code == 200
    assert "Capstone Project" in res.json()["recommended_modules"][0]
'@
  },
  @{
    Branch = "feature/roadmap-progress-api"
    File   = "backend/tests/roadmapIsolation.test.ts"
    Commit = "test(roadmap): verify roadmap progress is isolated per user"
    Title  = "test(roadmap): test per-user roadmap milestone isolation"
    Body   = "Verifies completing a milestone for user A does not affect user B."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Roadmap Per-User Isolation", () => {
  const app = createApp();

  it("tracks completed milestones separately per user", async () => {
    const userA = { "x-user-id": `rm_a_${Date.now()}` };
    const userB = { "x-user-id": `rm_b_${Date.now()}` };

    await request(app).post("/api/roadmaps/ai-ml/milestones/a1/toggle").set(userA);

    const listA = await request(app).get("/api/roadmaps").set(userA);
    const listB = await request(app).get("/api/roadmaps").set(userB);
    const rmA = listA.body.roadmaps.find((r: { slug: string }) => r.slug === "ai-ml");
    const rmB = listB.body.roadmaps.find((r: { slug: string }) => r.slug === "ai-ml");

    expect(rmA.completedMilestoneIds).toContain("a1");
    expect(rmB.completedMilestoneIds).toEqual([]);
  });
});
'@
  },
  @{
    Branch = "feature/course-crud-api"
    File   = "backend/tests/courseCatalog.test.ts"
    Commit = "test(courses): test GET /api/courses category filtering"
    Title  = "test(courses): verify course catalog category query filtering"
    Body   = "Tests GET /api/courses?category=Algorithms returns only matching category courses."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Course Catalog Filtering", () => {
  const app = createApp();

  it("filters courses by category query param", async () => {
    const res = await request(app).get("/api/courses?category=Algorithms");
    expect(res.status).toBe(200);
    expect(res.body.courses.length).toBeGreaterThanOrEqual(1);
    expect(
      res.body.courses.every((c: { category: string }) => c.category === "Algorithms")
    ).toBe(true);
  });
});
'@
  },
  @{
    Branch = "feature/lesson-crud-api"
    File   = "backend/tests/lessonMetadata.test.ts"
    Commit = "test(courses): verify all seeded lessons have valid durations and URLs"
    Title  = "test(courses): validate seeded lesson durations and video URLs"
    Body   = "Checks every course lesson in SEED_COURSES has positive durationMinutes and non-empty videoUrl."
    Code   = @'
import { describe, expect, it } from "vitest";
import { SEED_COURSES } from "../src/services/learningService.js";

describe("Seeded Lesson Metadata", () => {
  it("ensures every lesson has positive duration and a video URL", () => {
    for (const course of SEED_COURSES) {
      expect(course.lessons.length).toBeGreaterThan(0);
      for (const lesson of course.lessons) {
        expect(lesson.durationMinutes).toBeGreaterThan(0);
        expect(lesson.videoUrl.startsWith("https://")).toBe(true);
      }
    }
  });
});
'@
  },
  @{
    Branch = "feature/course-enroll-api"
    File   = "backend/tests/courseLessonToggle.test.ts"
    Commit = "test(courses): verify lesson completion toggle on and off"
    Title  = "test(courses): test toggling course lesson completion twice"
    Body   = "Verifies POST /api/courses/:id/lessons/:lessonId/toggle adds then removes lessonId."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Course Lesson Toggle API", () => {
  const app = createApp();

  it("toggles a lesson complete and incomplete", async () => {
    const headers = { "x-user-id": `ltog_${Date.now()}` };
    const first = await request(app)
      .post("/api/courses/course-python-ai/lessons/p1/toggle")
      .set(headers);
    expect(first.status).toBe(200);
    expect(first.body.enrollment.completedLessonIds).toContain("p1");

    const second = await request(app)
      .post("/api/courses/course-python-ai/lessons/p1/toggle")
      .set(headers);
    expect(second.status).toBe(200);
    expect(second.body.enrollment.completedLessonIds).not.toContain("p1");
  });
});
'@
  },
  @{
    Branch = "feature/course-ratings-reviews"
    File   = "backend/tests/courseReviewUpdate.test.ts"
    Commit = "test(courses): verify saving valid course rating and review text"
    Title  = "test(courses): test saving valid course rating and review"
    Body   = "Tests PATCH /api/courses/:id/preferences persists rating (1..5) and review string."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Course Rating & Review API", () => {
  const app = createApp();

  it("stores valid rating and review on enrollment", async () => {
    const res = await request(app)
      .patch("/api/courses/course-dsa-interview/preferences")
      .set({ "x-user-id": `rev_${Date.now()}` })
      .send({ rating: 5, review: "Crystal clear DSA patterns!" });
    expect(res.status).toBe(200);
    expect(res.body.enrollment.rating).toBe(5);
    expect(res.body.enrollment.review).toBe("Crystal clear DSA patterns!");
  });
});
'@
  },
  @{
    Branch = "feature/course-catalog-ui"
    File   = "frontend/src/utils/courseProgressHelper.ts"
    Commit = "feat(courses): add course completion percentage and duration helpers"
    Title  = "feat(courses): add course duration and progress calculation helpers"
    Body   = "Adds pure TypeScript utilities for total course minutes and completion percentage."
    Code   = @'
import { CourseItem } from "@/services/learningService";

export function totalCourseMinutes(course: CourseItem): number {
  return course.lessons.reduce((sum, l) => sum + l.durationMinutes, 0);
}

export function courseCompletionPercent(course: CourseItem): number {
  if (course.lessons.length === 0) return 0;
  return Math.round((course.completedLessonIds.length / course.lessons.length) * 100);
}
'@
  },
  @{
    Branch = "feature/coding-sandbox-worker"
    File   = "backend/tests/codingSandboxPolicy.test.ts"
    Commit = "test(coding): verify Accepted vs Wrong Answer verdicts in codingService"
    Title  = "test(coding): test Accepted vs Wrong Answer sandbox contract verdicts"
    Body   = "Tests submitCodeToSandbox returns Wrong Answer for incomplete code and Accepted for valid return logic."
    Code   = @'
import { describe, expect, it } from "vitest";
import { submitCodeToSandbox } from "../src/services/codingService.js";

describe("Coding Sandbox Verdict Policy", () => {
  it("marks incomplete snippets as Wrong Answer and valid solutions Accepted", () => {
    const wrong = submitCodeToSandbox("u1", "prob-two-sum", "python", "x = 1");
    expect(wrong?.status).toBe("Wrong Answer");

    const ok = submitCodeToSandbox(
      "u1",
      "prob-two-sum",
      "python",
      "def solve(nums): return [0, 1]"
    );
    expect(ok?.status).toBe("Accepted");
  });
});
'@
  },
  @{
    Branch = "feature/coding-test-runner"
    File   = "backend/tests/codingLanguages.test.ts"
    Commit = "test(coding): verify submissions across javascript, python, java, and c"
    Title  = "test(coding): test multi-language submission support on /api/coding/submit"
    Body   = "Submits solutions in javascript, python, java, and c and verifies 201 status for each."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Multi-Language Coding Submissions", () => {
  const app = createApp();

  it.each(["javascript", "python", "java", "c"])(
    "accepts submission in %s",
    async (language) => {
      const res = await request(app).post("/api/coding/submit").send({
        problemId: "prob-valid-parens",
        language,
        code: "// sample solution\nreturn true; print('ok'); printf('ok'); System.out.println();",
      });
      expect(res.status).toBe(201);
      expect(res.body.submission.language).toBe(language);
    }
  );
});
'@
  },
  @{
    Branch = "feature/coding-history-api"
    File   = "backend/tests/codingHistoryOrder.test.ts"
    Commit = "test(coding): verify newest submission appears first in history"
    Title  = "test(coding): test newest-first ordering in /api/coding/submissions"
    Body   = "Submits two coding attempts and verifies the most recent submission is returned first."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Coding Submission History Ordering", () => {
  const app = createApp();

  it("returns newest submission first", async () => {
    const headers = { "x-user-id": `ord_${Date.now()}` };
    await request(app).post("/api/coding/submit").set(headers).send({
      problemId: "prob-two-sum",
      language: "javascript",
      code: "function solve() { return [0, 1]; }",
    });
    await request(app).post("/api/coding/submit").set(headers).send({
      problemId: "prob-valid-parens",
      language: "python",
      code: "def solve(): return True",
    });

    const hist = await request(app).get("/api/coding/submissions").set(headers);
    expect(hist.status).toBe(200);
    expect(hist.body.submissions[0].problemId).toBe("prob-valid-parens");
  });
});
'@
  },
  @{
    Branch = "feature/coding-editor-ui"
    File   = "frontend/src/utils/editorStarterTemplates.ts"
    Commit = "feat(coding): add starter code templates for JS, Python, Java, and C"
    Title  = "feat(coding): add multi-language starter templates for Coding Playground"
    Body   = "Provides default starter templates for javascript, python, java, and c in the editor."
    Code   = @'
export const EDITOR_STARTER_TEMPLATES: Record<string, string> = {
  javascript: "function solve(input) {\n  return input;\n}\n",
  python: "def solve(data):\n    return data\n",
  java: "public class Solution {\n  public static void main(String[] args) {\n    System.out.println(\"Ready\");\n  }\n}\n",
  c: "#include <stdio.h>\nint main() {\n  printf(\"Ready\\n\");\n  return 0;\n}\n",
};
'@
  },
  @{
    Branch = "feature/code-review-static"
    File   = "ai-service/tests/test_code_review_security.py"
    Commit = "test(ai): test static detection of eval/innerHTML and TODO markers"
    Title  = "test(ai): test security and cleanup warnings in /code-review/evaluate"
    Body   = "Verifies FastAPI static reviewer flags eval()/innerHTML risks and TODO markers."
    Code   = @'
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_detects_eval_and_todo():
    res = client.post(
        "/code-review/evaluate",
        json={"language": "JavaScript", "code": "// TODO: sanitize\neval(userInput);"},
    )
    assert res.status_code == 200
    suggestions = " ".join(res.json()["suggestions"])
    assert "Security risk" in suggestions
    assert "TODO" in suggestions
'@
  },
  @{
    Branch = "feature/code-review-llm"
    File   = "ai-service/tests/test_code_review_long.py"
    Commit = "test(ai): verify modularity warning for long files in code review router"
    Title  = "test(ai): test modularity suggestion for >50 line code snippets"
    Body   = "Verifies /code-review/evaluate advises splitting files longer than 50 lines."
    Code   = @'
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_long_snippet_modularity_hint():
    long_code = "\n".join(["x = 1" for _ in range(55)])
    res = client.post(
        "/code-review/evaluate",
        json={"language": "Python", "code": long_code},
    )
    assert res.status_code == 200
    assert res.json()["line_count"] == 55
    assert any("smaller single-purpose functions" in s for s in res.json()["suggestions"])
'@
  },
  @{
    Branch = "feature/code-review-api"
    File   = "backend/tests/codeReviewLineCount.test.ts"
    Commit = "test(ai): verify POST /api/ai/code-review counts snippet lines accurately"
    Title  = "test(ai): test line_count accuracy in /api/ai/code-review"
    Body   = "Submits a multi-line snippet to /api/ai/code-review and verifies line_count matches."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("AI Code Review Line Count", () => {
  const app = createApp();

  it("reports accurate line_count for multi-line snippets", async () => {
    const res = await request(app).post("/api/ai/code-review").send({
      language: "JavaScript",
      code: "const a = 1;\nconst b = 2;\nconsole.log(a + b);",
    });
    expect(res.status).toBe(200);
    expect(res.body.data.line_count).toBe(3);
  });
});
'@
  },
  @{
    Branch = "feature/code-review-ui"
    File   = "frontend/src/utils/codeReviewSeverity.ts"
    Commit = "feat(ai): classify code review suggestions by severity"
    Title  = "feat(ai): add code review suggestion severity classifier"
    Body   = "Categorizes AI code review hints into Security, Performance, or Maintainability."
    Code   = @'
export function classifyReviewSuggestion(
  text: string
): "Security" | "Performance" | "Maintainability" {
  const lower = text.toLowerCase();
  if (lower.includes("security") || lower.includes("xss") || lower.includes("eval")) {
    return "Security";
  }
  if (lower.includes("complexity") || lower.includes("o(n")) {
    return "Performance";
  }
  return "Maintainability";
}
'@
  },
  @{
    Branch = "feature/project-catalog-api"
    File   = "backend/tests/projectCatalog.test.ts"
    Commit = "test(projects): verify GET /api/projects returns Beginner, Intermediate, Advanced"
    Title  = "test(projects): test project catalog tiers and checklists"
    Body   = "Verifies GET /api/projects returns all 3 difficulty levels with non-empty checklists."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Project Catalog API", () => {
  const app = createApp();

  it("returns Beginner, Intermediate, and Advanced project templates", async () => {
    const res = await request(app).get("/api/projects");
    expect(res.status).toBe(200);
    const levels = res.body.projects.map((p: { difficulty: string }) => p.difficulty);
    expect(levels).toContain("Beginner");
    expect(levels).toContain("Intermediate");
    expect(levels).toContain("Advanced");
  });
});
'@
  },
  @{
    Branch = "feature/project-github-submit"
    File   = "backend/tests/projectSubmissionUrl.test.ts"
    Commit = "test(projects): verify saving and listing githubRepoUrl submissions"
    Title  = "test(projects): test GitHub repo URL persistence on project submissions"
    Body   = "Submits a GitHub repo URL and verifies GET /api/projects/submissions returns it."
    Code   = @'
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("Project GitHub URL Submission", () => {
  const app = createApp();

  it("persists githubRepoUrl in user project submissions", async () => {
    const headers = { "x-user-id": `gh_${Date.now()}` };
    const repo = "https://github.com/Ramyasree1725/skillsphere-ai";

    await request(app)
      .post("/api/projects/proj-fraud/submit")
      .set(headers)
      .send({ githubRepoUrl: repo, submit: true });

    const list = await request(app).get("/api/projects/submissions").set(headers);
    expect(list.status).toBe(200);
    expect(list.body.submissions[0].githubRepoUrl).toBe(repo);
  });
});
'@
  },
  @{
    Branch = "feature/community-schema"
    File   = "backend/tests/communityAndAdminModels.test.ts"
    Commit = "test(models): verify Post, Notification, Report, and AuditLog schemas"
    Title  = "test(models): validate Community and Admin Mongoose schemas"
    Body   = "Tests default category, read flags, Open report status, and AuditLog validation."
    Code   = @'
import { describe, expect, it } from "vitest";
import { AuditLogModel } from "../src/models/AuditLog.js";
import { NotificationModel } from "../src/models/Notification.js";
import { PostModel } from "../src/models/Post.js";
import { ReportModel } from "../src/models/Report.js";

describe("Community & Admin Mongoose Schemas", () => {
  it("validates PostModel and NotificationModel defaults", () => {
    const post = new PostModel({
      authorId: "u-1",
      authorName: "Ramya",
      title: "MERN Question",
      body: "How to optimize MongoDB indexes?",
    });
    const notif = new NotificationModel({
      userId: "u-1",
      title: "Welcome",
      message: "Your roadmap is ready",
    });
    expect(post.category).toBe("Q&A");
    expect(notif.read).toBe(false);
    expect(post.validateSync()).toBeUndefined();
    expect(notif.validateSync()).toBeUndefined();
  });

  it("validates ReportModel and AuditLogModel defaults", () => {
    const report = new ReportModel({
      reporterId: "u-2",
      targetType: "post",
      targetId: "p-1",
      reason: "Duplicate post",
    });
    const audit = new AuditLogModel({
      actorId: "admin-1",
      actorRole: "admin",
      action: "USER_VERIFIED",
      target: "u-1",
    });
    expect(report.status).toBe("Open");
    expect(report.validateSync()).toBeUndefined();
    expect(audit.validateSync()).toBeUndefined();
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
