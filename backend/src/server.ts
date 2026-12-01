import http from "http";
import { Server as SocketIOServer } from "socket.io";
import { createApp } from "./app.js";
import { connectDatabase } from "./config/database.js";
import { env } from "./config/env.js";

async function bootstrap() {
  await connectDatabase();

  const app = createApp();
  const httpServer = http.createServer(app);

  const io = new SocketIOServer(httpServer, {
    cors: {
      origin: env.CLIENT_URL,
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log(`[Socket] Client connected: ${socket.id}`);
    socket.on("disconnect", () => {
      console.log(`[Socket] Client disconnected: ${socket.id}`);
    });
  });

  httpServer.listen(env.PORT, () => {
    console.log(
      `[SkillSphere Backend] Listening on http://localhost:${env.PORT} (${env.NODE_ENV})`
    );
  });
}

bootstrap().catch((error) => {
  console.error("[Fatal] Failed to start SkillSphere backend:", error);
  process.exit(1);
});
