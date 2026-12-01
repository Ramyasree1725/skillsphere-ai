# SkillSphere AI — 120-Branch & 120-Commit Roadmap

Every branch/commit maps 1-to-1 to a real, reviewable feature slice across the 20 modules (8+5+7+6+6+8+8+6+6+5+5+7+5+5+4+6+4+5+4+10 = **120**).

---

## 1. Authentication & Users (8)
1. `feature/auth-user-model` — `feat(auth): add Mongoose User and Profile schemas`
2. `feature/auth-password-hash` — `feat(auth): implement bcrypt hashing and password verification`
3. `feature/auth-jwt-tokens` — `feat(auth): add JWT access and refresh token utilities`
4. `feature/auth-register-api` — `feat(auth): implement POST /api/auth/register with Zod validation`
5. `feature/auth-login-api` — `feat(auth): implement POST /api/auth/login and token refresh`
6. `feature/auth-rbac-middleware` — `feat(auth): enforce role-based access control middleware`
7. `feature/auth-profile-api` — `feat(users): add GET/PATCH /api/users/profile endpoints`
8. `feature/auth-ui-pages` — `feat(frontend): connect Login, Register, and ProtectedRoute UI`

## 2. Dashboards (5)
9. `feature/dashboard-student-overview` — `feat(dashboard): build Student Dashboard overview metrics`
10. `feature/dashboard-trainer-overview` — `feat(dashboard): build Trainer Dashboard cohort summary`
11. `feature/dashboard-recruiter-overview` — `feat(dashboard): build Recruiter Dashboard hiring pipeline`
12. `feature/dashboard-admin-overview` — `feat(dashboard): build Admin Dashboard platform summary`
13. `feature/dashboard-api-aggregation` — `feat(backend): add GET /api/dashboard/overview endpoint`

## 3. Career AI (7)
14. `feature/ai-career-fastapi-baseline` — `feat(ai): add role skill baselines in FastAPI career router`
15. `feature/ai-career-gemini-client` — `feat(ai): add optional Gemini API client with fallback`
16. `feature/ai-career-gap-engine` — `feat(ai): compute matched skills and skill gap percentages`
17. `feature/ai-career-express-proxy` — `feat(backend): wire POST /api/ai/career-guide endpoint`
18. `feature/ai-career-chatbot` — `feat(ai): implement career FAQ mentor chat endpoint`
19. `feature/ai-career-ui` — `feat(frontend): build interactive AI Career Guide page`
20. `feature/ai-career-tests` — `test(ai): add career analyzer API tests`

## 4. Skill Assessment (6)
21. `feature/assessment-schema` — `feat(assessment): create Assessment and Question Mongoose models`
22. `feature/assessment-seed` — `feat(assessment): add starter technical assessment question bank`
23. `feature/assessment-timer-api` — `feat(assessment): implement timed assessment start & submit APIs`
24. `feature/assessment-scoring` — `feat(assessment): compute difficulty-weighted skill level report`
25. `feature/assessment-ui` — `feat(frontend): build timed Skill Assessment runner UI`
26. `feature/assessment-tests` — `test(assessment): add scoring & validation unit tests`

## 5. Personalized Learning Paths (6)
27. `feature/roadmap-schema` — `feat(roadmap): add Roadmap Mongoose model`
28. `feature/roadmap-templates` — `feat(roadmap): seed MERN, Python, Java, AI/ML, Data Science paths`
29. `feature/roadmap-ai-recommender` — `feat(ai): recommend next lessons from assessment results`
30. `feature/roadmap-progress-api` — `feat(roadmap): add milestone completion tracking endpoints`
31. `feature/roadmap-ui` — `feat(frontend): build interactive Learning Roadmap timeline UI`
32. `feature/roadmap-tests` — `test(roadmap): verify roadmap progress calculations`

## 6. Video Course Management (8)
33. `feature/course-schema` — `feat(courses): create Course, Lesson, and Enrollment schemas`
34. `feature/course-crud-api` — `feat(courses): add Trainer course creation & update APIs`
35. `feature/lesson-crud-api` — `feat(courses): add video lesson upload/metadata endpoints`
36. `feature/course-enroll-api` — `feat(courses): implement student course enrollment & progress`
37. `feature/course-bookmarks-notes` — `feat(courses): add lesson bookmarks and personal notes`
38. `feature/course-ratings-reviews` — `feat(courses): add course rating and review endpoints`
39. `feature/course-catalog-ui` — `feat(frontend): build Course Catalog and Video Player UI`
40. `feature/course-tests` — `test(courses): add enrollment and RBAC API tests`

## 7. Coding Playground (8)
41. `feature/coding-problem-schema` — `feat(coding): create CodingProblem and Submission schemas`
42. `feature/coding-problem-crud` — `feat(coding): add coding challenge CRUD and filter APIs`
43. `feature/coding-sandbox-worker` — `feat(coding): isolate execution worker with CPU/memory/time limits`
44. `feature/coding-test-runner` — `feat(coding): evaluate stdout against hidden test cases`
45. `feature/coding-history-api` — `feat(coding): store and return user submission history`
46. `feature/coding-editor-ui` — `feat(frontend): build multi-language Coding Playground editor`
47. `feature/coding-results-panel` — `feat(frontend): display test-case pass/fail diagnostics`
48. `feature/coding-sandbox-tests` — `test(coding): verify timeout and sandbox isolation guards`

## 8. AI Code Review (6)
49. `feature/code-review-static` — `feat(ai): add complexity and security static analyzer`
50. `feature/code-review-llm` — `feat(ai): add plain-language Gemini code review explanations`
51. `feature/code-review-schema` — `feat(backend): persist CodeReview feedback records`
52. `feature/code-review-api` — `feat(backend): wire POST /api/ai/code-review endpoint`
53. `feature/code-review-ui` — `feat(frontend): build AI Code Review page`
54. `feature/code-review-tests` — `test(ai): test static code review rules`

## 9. Project Builder (6)
55. `feature/project-schema` — `feat(projects): create Project and ProjectSubmission schemas`
56. `feature/project-catalog-api` — `feat(projects): seed beginner, intermediate, advanced projects`
57. `feature/project-checklist-api` — `feat(projects): track student task checklist completion`
58. `feature/project-github-submit` — `feat(projects): validate and submit GitHub repository links`
59. `feature/project-mentor-feedback` — `feat(projects): allow Trainers to grade & review projects`
60. `feature/project-builder-ui` — `feat(frontend): build Project Builder workspace UI`

## 10. Resume Builder (5)
61. `feature/resume-schema` — `feat(resumes): create Resume Mongoose schema`
62. `feature/resume-crud-api` — `feat(resumes): implement resume save, load, and completeness check`
63. `feature/resume-ai-bullets` — `feat(ai): add ATS bullet enhancer endpoint`
64. `feature/resume-pdf-export` — `feat(frontend): add multi-template Resume Builder & PDF export`
65. `feature/resume-tests` — `test(resumes): test completeness score calculations`

## 11. Portfolio Builder (5)
66. `feature/portfolio-schema` — `feat(portfolios): create Portfolio schema with public slug`
67. `feature/portfolio-crud-api` — `feat(portfolios): add portfolio editor & GitHub/LinkedIn sync`
68. `feature/portfolio-public-api` — `feat(portfolios): expose public GET /api/portfolios/:username`
69. `feature/portfolio-templates-ui` — `feat(frontend): build Dark Neon public portfolio showcase`
70. `feature/portfolio-tests` — `test(portfolios): verify slug uniqueness and public read access`

## 12. Interview Preparation (7)
71. `feature/interview-schema` — `feat(interviews): create MockInterview session schema`
72. `feature/interview-question-bank` — `feat(interviews): add Technical, HR, and Coding question sets`
73. `feature/interview-ai-evaluator` — `feat(ai): score answers with STAR method feedback`
74. `feature/interview-session-api` — `feat(interviews): implement start/answer/finish interview APIs`
75. `feature/interview-report-api` — `feat(interviews): generate interview progress summary`
76. `feature/interview-ui` — `feat(frontend): build AI Mock Interview Coach UI`
77. `feature/interview-tests` — `test(interviews): test interview scoring and session persistence`

## 13. Quiz & Assessment System (5)
78. `feature/quiz-schema` — `feat(quizzes): create Quiz and QuizResult schemas`
79. `feature/quiz-engine-api` — `feat(quizzes): implement topic-wise quiz fetch & auto-scoring`
80. `feature/quiz-leaderboard-api` — `feat(quizzes): compute topic and global leaderboards`
81. `feature/quiz-center-ui` — `feat(frontend): build Quiz Center with timer and explanations`
82. `feature/quiz-tests` — `test(quizzes): verify score calculation and attempt history`

## 14. Progress Tracking & Analytics (5)
83. `feature/analytics-aggregation` — `feat(analytics): aggregate daily, weekly, and monthly metrics`
84. `feature/analytics-streaks` — `feat(analytics): compute learning streaks and goal tracking`
85. `feature/analytics-trainer-view` — `feat(analytics): add cohort analytics for Trainers`
86. `feature/analytics-charts-ui` — `feat(frontend): build Recharts learning analytics dashboard`
87. `feature/analytics-tests` — `test(analytics): verify date-range metric aggregations`

## 15. Certificates (4)
88. `feature/certificate-schema` — `feat(certificates): create Certificate schema with unique ID`
89. `feature/certificate-issue-verify` — `feat(certificates): issue completion certificates & QR verify API`
90. `feature/certificate-ui` — `feat(frontend): render downloadable & verifiable certificates`
91. `feature/certificate-tests` — `test(certificates): enforce eligibility rules before issuance`

## 16. Job Portal (6)
92. `feature/job-schema` — `feat(jobs): create Job and Application Mongoose schemas`
93. `feature/job-crud-api` — `feat(jobs): allow Recruiters to create/manage job listings`
94. `feature/job-search-filters` — `feat(jobs): add keyword, stack, and experience search filters`
95. `feature/job-apply-save-api` — `feat(jobs): add student apply, save job, and status tracking`
96. `feature/job-portal-ui` — `feat(frontend): build Job Search and Recruiter Applications UI`
97. `feature/job-tests` — `test(jobs): verify recruiter RBAC and duplicate application guards`

## 17. Internship Portal (4)
98. `feature/internship-schema` — `feat(internships): create Internship listing schema`
99. `feature/internship-filter-api` — `feat(internships): filter by remote/onsite, duration, and skills`
100. `feature/internship-apply-ui` — `feat(frontend): build Internship Portal and tracker UI`
101. `feature/internship-tests` — `test(internships): add internship application API tests`

## 18. Student Community (5)
102. `feature/community-schema` — `feat(community): create Post and Comment schemas`
103. `feature/community-posts-api` — `feat(community): add Q&A posts, study groups, and upvotes`
104. `feature/community-reporting` — `feat(community): add content reporting for moderation`
105. `feature/community-forum-ui` — `feat(frontend): build Student Community forum UI`
106. `feature/community-tests` — `test(community): test upvote idempotency and post validation`

## 19. Notifications (4)
107. `feature/notification-schema` — `feat(notifications): create Notification schema`
108. `feature/notification-socket-io` — `feat(notifications): push real-time Socket.IO alerts`
109. `feature/notification-center-ui` — `feat(frontend): build Notifications bell and read/unread UI`
110. `feature/notification-tests` — `test(notifications): verify mark-as-read authorization`

## 20. Admin Panel (10)
111. `feature/admin-audit-log-schema` — `feat(admin): create AuditLog and Report Mongoose schemas`
112. `feature/admin-user-management` — `feat(admin): add user suspend/role-update APIs`
113. `feature/admin-trainer-approval` — `feat(admin): implement Trainer approval workflow`
114. `feature/admin-course-moderation` — `feat(admin): add course review and publish controls`
115. `feature/admin-job-moderation` — `feat(admin): add job & internship moderation endpoints`
116. `feature/admin-certificate-audit` — `feat(admin): add certificate verification & revocation API`
117. `feature/admin-content-reports` — `feat(admin): resolve flagged community posts and comments`
118. `feature/admin-platform-analytics` — `feat(admin): build global KPIs and usage reports API`
119. `feature/admin-panel-ui` — `feat(frontend): build complete Admin Control Center UI`
120. `feature/admin-e2e-security` — `test(admin): verify RBAC, audit logging, and E2E flows`
