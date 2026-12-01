import axios from "axios";
import { Router } from "express";
import { env } from "../config/env.js";
import { BACKEND_MODULES, BackendModuleSpec } from "../modules/moduleRegistry.js";
import { aiRouter } from "./aiRoutes.js";
import { authRouter } from "./authRoutes.js";
import { courseRouter } from "./courseRoutes.js";
import { dashboardRouter } from "./dashboardRoutes.js";
import { roadmapRouter } from "./roadmapRoutes.js";
import { userRouter } from "./userRoutes.js";

function createModuleFoundationRouter(spec: BackendModuleSpec): Router {
  const router = Router();

  router.get("/", (_req, res) => {
    res.json({
      success: true,
      moduleId: spec.id,
      module: spec.name,
      phase: spec.phase,
      summary: spec.summary,
      status: "foundation_ready",
    });
  });

  return router;
}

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
apiRouter.use("/courses", courseRouter);
apiRouter.use("/roadmaps", roadmapRouter);
apiRouter.use("/ai", aiRouter);

for (const mod of BACKEND_MODULES) {
  apiRouter.use(mod.mountPath, createModuleFoundationRouter(mod));
}
