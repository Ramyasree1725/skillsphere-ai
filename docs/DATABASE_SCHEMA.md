# SkillSphere AI — MongoDB Database Schema Map

All 20 core collections are modeled in `backend/src/models/`:

- `users` (`User.ts`) — Account credentials, role (`student | trainer | recruiter | admin`), verification, and developer links
- `courses` (`Course.ts`) & `enrollments` (`Enrollment.ts`) — Courses, video lessons, lesson completion, bookmarks, notes, and reviews
- `assessments` (`Assessment.ts`), `questions` (`Question.ts`), `quizresults` (`QuizResult.ts`) — Assessments and quiz scores
- `codingproblems` (`CodingProblem.ts`), `submissions` (`Submission.ts`), `codereviews` (`CodeReview.ts`) — Coding challenges and AI reviews
- `projects` (`Project.ts`), `projectsubmissions` (`ProjectSubmission.ts`) — Guided projects and mentor reviews
- `resumes` (`Resume.ts`) & `portfolios` (`Portfolio.ts`) — Resume completeness and public portfolio slugs
- `mockinterviews` (`MockInterview.ts`) & `certificates` (`Certificate.ts`) — Interview records and verifiable certificate IDs
- `jobs` (`Job.ts`), `internships` (`Internship.ts`), `applications` (`Application.ts`) — Hiring pipeline
- `posts` (`Post.ts`), `notifications` (`Notification.ts`), `reports` (`Report.ts`), `auditlogs` (`AuditLog.ts`) — Community, alerts, and admin governance
