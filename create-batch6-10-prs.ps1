$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$Owner = "Ramyasree1725"
$Repo = "skillsphere-ai"
$BaseBranch = "main"

Write-Host "=== SkillSphere AI - Creating Batch 6 (10 More Real PRs) ===" -ForegroundColor Cyan

git checkout $BaseBranch | Out-Null
$dirty = git status --porcelain
if ($dirty) {
  git add create-batch6-10-prs.ps1 create-batch6-10-prs.bat
  git commit -m "chore: add batch 6 PR helper for Mongoose schema test suites" | Out-Null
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
    Branch = "feature/assessment-schema"
    File   = "backend/tests/assessmentModel.test.ts"
    Commit = "test(models): verify AssessmentModel and QuestionModel defaults"
    Title  = "test(models): validate AssessmentModel and QuestionModel schemas"
    Body   = "Tests default difficulty/duration on AssessmentModel and required fields on QuestionModel."
    Code   = @'
import { describe, expect, it } from "vitest";
import { AssessmentModel } from "../src/models/Assessment.js";
import { QuestionModel } from "../src/models/Question.js";

describe("Assessment & Question Schemas", () => {
  it("applies default duration and Beginner difficulty", () => {
    const doc = new AssessmentModel({ title: "TS Check", track: "MERN" });
    expect(doc.difficulty).toBe("Beginner");
    expect(doc.durationMinutes).toBe(20);
    expect(doc.validateSync()).toBeUndefined();
  });

  it("validates QuestionModel required fields", () => {
    const q = new QuestionModel({
      topic: "React",
      prompt: "What hook manages local state?",
      options: ["useState", "useMemo"],
      correctIndex: 0,
    });
    expect(q.validateSync()).toBeUndefined();
  });
});
'@
  },
  @{
    Branch = "feature/coding-problem-schema"
    File   = "backend/tests/codingModels.test.ts"
    Commit = "test(models): verify CodingProblemModel and SubmissionModel schemas"
    Title  = "test(models): validate CodingProblemModel and SubmissionModel defaults"
    Body   = "Tests default supported languages on CodingProblemModel and Queued status on SubmissionModel."
    Code   = @'
import { describe, expect, it } from "vitest";
import { CodingProblemModel } from "../src/models/CodingProblem.js";
import { SubmissionModel } from "../src/models/Submission.js";

describe("CodingProblem & Submission Schemas", () => {
  it("sets default supported languages on CodingProblemModel", () => {
    const prob = new CodingProblemModel({
      slug: "reverse-string",
      title: "Reverse String",
      description: "Reverse an array of characters in-place.",
    });
    expect(prob.difficulty).toBe("Easy");
    expect(prob.languages).toContain("python");
    expect(prob.validateSync()).toBeUndefined();
  });

  it("sets default Queued status on SubmissionModel", () => {
    const sub = new SubmissionModel({
      userId: "u-1",
      problemId: "prob-1",
      language: "javascript",
      code: "return [];",
    });
    expect(sub.status).toBe("Queued");
    expect(sub.validateSync()).toBeUndefined();
  });
});
'@
  },
  @{
    Branch = "feature/code-review-schema"
    File   = "backend/tests/codeReviewModel.test.ts"
    Commit = "test(models): verify CodeReviewModel defaults and validation"
    Title  = "test(models): validate CodeReviewModel schema"
    Body   = "Tests default rule_based engine and required language/code fields on CodeReviewModel."
    Code   = @'
import { describe, expect, it } from "vitest";
import { CodeReviewModel } from "../src/models/CodeReview.js";

describe("CodeReviewModel Schema", () => {
  it("applies rule_based default engine and passes validation", () => {
    const doc = new CodeReviewModel({
      userId: "u-1",
      language: "TypeScript",
      code: "const x = 1;",
      suggestions: ["Use descriptive names"],
    });
    expect(doc.engine).toBe("rule_based");
    expect(doc.validateSync()).toBeUndefined();
  });
});
'@
  },
  @{
    Branch = "feature/project-schema"
    File   = "backend/tests/projectModels.test.ts"
    Commit = "test(models): verify ProjectModel and ProjectSubmissionModel defaults"
    Title  = "test(models): validate ProjectModel and ProjectSubmissionModel schemas"
    Body   = "Tests default difficulty on ProjectModel and In Progress status on ProjectSubmissionModel."
    Code   = @'
import { describe, expect, it } from "vitest";
import { ProjectModel } from "../src/models/Project.js";
import { ProjectSubmissionModel } from "../src/models/ProjectSubmission.js";

describe("Project & ProjectSubmission Schemas", () => {
  it("applies default Beginner difficulty on ProjectModel", () => {
    const proj = new ProjectModel({
      slug: "task-tracker",
      title: "Task Tracker",
      description: "Build a Kanban board.",
    });
    expect(proj.difficulty).toBe("Beginner");
    expect(proj.validateSync()).toBeUndefined();
  });

  it("applies default In Progress status on ProjectSubmissionModel", () => {
    const sub = new ProjectSubmissionModel({ userId: "u-1", projectId: "p-1" });
    expect(sub.status).toBe("In Progress");
    expect(sub.validateSync()).toBeUndefined();
  });
});
'@
  },
  @{
    Branch = "feature/resume-schema"
    File   = "backend/tests/resumeModel.test.ts"
    Commit = "test(models): verify ResumeModel template enum and defaults"
    Title  = "test(models): validate ResumeModel schema and template enum"
    Body   = "Tests default minimal-ats template and enum validation for ResumeModel."
    Code   = @'
import { describe, expect, it } from "vitest";
import { ResumeModel } from "../src/models/Resume.js";

describe("ResumeModel Schema", () => {
  it("defaults template to minimal-ats", () => {
    const doc = new ResumeModel({
      userId: "u-1",
      fullName: "Ramya Sri",
      email: "ramya@skillsphere.ai",
    });
    expect(doc.template).toBe("minimal-ats");
    expect(doc.validateSync()).toBeUndefined();
  });

  it("rejects invalid template enum", () => {
    const doc = new ResumeModel({
      userId: "u-2",
      fullName: "Test",
      email: "t@skillsphere.ai",
      template: "unknown-template",
    });
    expect(doc.validateSync()?.errors.template).toBeDefined();
  });
});
'@
  },
  @{
    Branch = "feature/portfolio-schema"
    File   = "backend/tests/portfolioModel.test.ts"
    Commit = "test(models): verify PortfolioModel lowercase slug and headline default"
    Title  = "test(models): validate PortfolioModel slug casing and defaults"
    Body   = "Verifies PortfolioModel lowercases usernames and applies the default Full-Stack Developer headline."
    Code   = @'
import { describe, expect, it } from "vitest";
import { PortfolioModel } from "../src/models/Portfolio.js";

describe("PortfolioModel Schema", () => {
  it("lowercases username and sets default headline", () => {
    const doc = new PortfolioModel({ userId: "u-1", username: "RamyaDev" });
    expect(doc.username).toBe("ramyadev");
    expect(doc.headline).toBe("Full-Stack Developer");
    expect(doc.validateSync()).toBeUndefined();
  });
});
'@
  },
  @{
    Branch = "feature/interview-schema"
    File   = "backend/tests/interviewModel.test.ts"
    Commit = "test(models): verify MockInterviewModel category enum and score bounds"
    Title  = "test(models): validate MockInterviewModel schema and score range"
    Body   = "Tests Technical default category and score upper bound rejection on MockInterviewModel."
    Code   = @'
import { describe, expect, it } from "vitest";
import { MockInterviewModel } from "../src/models/MockInterview.js";

describe("MockInterviewModel Schema", () => {
  it("defaults category to Technical and validates bounds", () => {
    const doc = new MockInterviewModel({
      userId: "u-1",
      question: "Explain REST statelessness",
      answer: "Each request carries all auth and context needed.",
      score: 9,
    });
    expect(doc.category).toBe("Technical");
    expect(doc.validateSync()).toBeUndefined();
  });

  it("rejects scores greater than 10", () => {
    const doc = new MockInterviewModel({
      userId: "u-1",
      question: "Q",
      answer: "A",
      score: 15,
    });
    expect(doc.validateSync()?.errors.score).toBeDefined();
  });
});
'@
  },
  @{
    Branch = "feature/quiz-schema"
    File   = "backend/tests/quizResultModel.test.ts"
    Commit = "test(models): verify QuizResultModel required scoring fields"
    Title  = "test(models): validate QuizResultModel schema"
    Body   = "Tests valid QuizResultModel creation and missing required field rejection."
    Code   = @'
import { describe, expect, it } from "vitest";
import { QuizResultModel } from "../src/models/QuizResult.js";

describe("QuizResultModel Schema", () => {
  it("validates complete quiz result documents", () => {
    const doc = new QuizResultModel({
      userId: "u-1",
      topic: "TypeScript",
      score: 4,
      totalQuestions: 5,
      percentage: 80,
    });
    expect(doc.validateSync()).toBeUndefined();
  });

  it("requires percentage field", () => {
    const doc = new QuizResultModel({ userId: "u-1", topic: "React", score: 2, totalQuestions: 3 });
    expect(doc.validateSync()?.errors.percentage).toBeDefined();
  });
});
'@
  },
  @{
    Branch = "feature/certificate-schema"
    File   = "backend/tests/certificateModel.test.ts"
    Commit = "test(models): verify CertificateModel defaults and required fields"
    Title  = "test(models): validate CertificateModel schema defaults"
    Body   = "Tests default verified=true flag and issuedAt timestamp on CertificateModel."
    Code   = @'
import { describe, expect, it } from "vitest";
import { CertificateModel } from "../src/models/Certificate.js";

describe("CertificateModel Schema", () => {
  it("sets verified=true and issuedAt by default", () => {
    const doc = new CertificateModel({
      certificateId: "SSAI-ABCDEF1234",
      userId: "u-1",
      recipientName: "Ramya Sri",
      courseTitle: "MERN + TypeScript Mastery",
    });
    expect(doc.verified).toBe(true);
    expect(doc.issuedAt).toBeInstanceOf(Date);
    expect(doc.validateSync()).toBeUndefined();
  });
});
'@
  },
  @{
    Branch = "feature/job-schema"
    File   = "backend/tests/opportunityModels.test.ts"
    Commit = "test(models): verify JobModel, InternshipModel, and ApplicationModel schemas"
    Title  = "test(models): validate Job, Internship, and Application schemas"
    Body   = "Tests default location/mode/status fields and enum validation across opportunity schemas."
    Code   = @'
import { describe, expect, it } from "vitest";
import { ApplicationModel } from "../src/models/Application.js";
import { InternshipModel } from "../src/models/Internship.js";
import { JobModel } from "../src/models/Job.js";

describe("Job, Internship & Application Schemas", () => {
  it("applies default Remote values on JobModel and InternshipModel", () => {
    const job = new JobModel({
      recruiterId: "r-1",
      title: "Backend Developer",
      company: "NovaCloud",
      description: "Build TypeScript APIs.",
    });
    const intern = new InternshipModel({
      recruiterId: "r-1",
      title: "Frontend Intern",
      organization: "PixelForge",
    });
    expect(job.location).toBe("Remote");
    expect(intern.mode).toBe("Remote");
    expect(job.validateSync()).toBeUndefined();
    expect(intern.validateSync()).toBeUndefined();
  });

  it("defaults ApplicationModel status to Applied", () => {
    const appDoc = new ApplicationModel({
      userId: "u-1",
      targetType: "job",
      targetId: "job-1",
    });
    expect(appDoc.status).toBe("Applied");
    expect(appDoc.validateSync()).toBeUndefined();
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
