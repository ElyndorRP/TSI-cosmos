import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { loginHandler, verifyTokenHandler, changePasswordHandler } from "./routes/auth";
import { getSanctionsHandler, markSanctionAsReadHandler } from "./routes/sanctions";
import { getUsersHandler, createUserHandler } from "./routes/users";
import { createAbsenceRequestHandler, getAbsenceRequestsHandler } from "./routes/absence";
import { createReportHandler, getReportsHandler } from "./routes/signalement";
import { updateUserHandler, addSanctionHandler, deleteUserHandler } from "./routes/user-management";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Auth routes
  app.post("/api/auth/login", loginHandler);
  app.get("/api/auth/verify", verifyTokenHandler);
  app.post("/api/auth/change-password", changePasswordHandler);

  // Sanctions routes
  app.get("/api/sanctions", getSanctionsHandler);
  app.post("/api/sanctions/:sanctionId/read", markSanctionAsReadHandler);

  // Users routes
  app.get("/api/users", getUsersHandler);
  app.post("/api/users/create", createUserHandler);
  app.put("/api/users/:userId", updateUserHandler);
  app.delete("/api/users/:userId", deleteUserHandler);
  app.post("/api/users/:userId/sanctions", addSanctionHandler);

  // Absence routes
  app.post("/api/absence", createAbsenceRequestHandler);
  app.get("/api/absence", getAbsenceRequestsHandler);

  // Signalement routes
  app.post("/api/signalement", createReportHandler);
  app.get("/api/signalement", getReportsHandler);

  return app;
}
