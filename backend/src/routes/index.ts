import axios from "axios";
import { Router } from "express";
import { env } from "../config/env.js";
import { BACKEND_MODULES } from "../modules/moduleRegistry.js";
import { adminRouter } from "./adminRoutes.js";
import { aiRouter } from "./aiRoutes.js";
import { analyticsRouter } from "./analyticsRoutes.js";
import { assessmentRouter } from "./assessmentRoutes.js";
import { authRouter } from "./authRoutes.js";
import { certificateRouter } from "./certificateRoutes.js";
import { codingRouter } from "./codingRoutes.js";
import { communityRouter } from "./communityRoutes.js";
import { courseRouter } from "./courseRoutes.js";
import { dashboardRouter } from "./dashboardRoutes.js";
import { internshipRouter } from "./internshipRoutes.js";
import { interviewRouter } from "./interviewRoutes.js";
import { jobRouter } from "./jobRoutes.js";
import { notificationRouter } from "./notificationRoutes.js";
import { portfolioRouter } from "./portfolioRoutes.js";
import { projectRouter } from "./projectRoutes.js";
import { quizRouter } from "./quizRoutes.js";
import { resumeRouter } from "./resumeRoutes.js";
import { roadmapRouter } from "./roadmapRoutes.js";
import { userRouter } from "./userRoutes.js";

export const apiRouter = Router();

apiRouter.get("/health", async (_req, res) => {
  let aiServiceStatus = "offline";
  try {
    const response = await axios.get(`${env.AI_SERVICE_URL}/health`, {
      timeout: 1500,
    });
    if (response.status === 200) {
      aiServiceStatus = "healthy";
    }
  } catch {
    aiServiceStatus = "unreachable";
  }

  res.json({
    status: "ok",
    service: "skillsphere-backend",
    environment: env.NODE_ENV,
    modulesRegistered: 20,
    aiServiceStatus,
    timestamp: new Date().toISOString(),
  });
});

apiRouter.get("/modules", (_req, res) => {
  res.json({
    success: true,
    totalModules: 20,
    routes: BACKEND_MODULES,
  });
});

apiRouter.use("/auth", authRouter);
apiRouter.use("/users", userRouter);
apiRouter.use("/dashboard", dashboardRouter);
apiRouter.use("/ai", aiRouter);
apiRouter.use("/assessments", assessmentRouter);
apiRouter.use("/roadmaps", roadmapRouter);
apiRouter.use("/courses", courseRouter);
apiRouter.use("/coding", codingRouter);
apiRouter.use("/projects", projectRouter);
apiRouter.use("/resumes", resumeRouter);
apiRouter.use("/portfolios", portfolioRouter);
apiRouter.use("/interviews", interviewRouter);
apiRouter.use("/quizzes", quizRouter);
apiRouter.use("/analytics", analyticsRouter);
apiRouter.use("/certificates", certificateRouter);
apiRouter.use("/jobs", jobRouter);
apiRouter.use("/internships", internshipRouter);
apiRouter.use("/community", communityRouter);
apiRouter.use("/notifications", notificationRouter);
apiRouter.use("/admin", adminRouter);
