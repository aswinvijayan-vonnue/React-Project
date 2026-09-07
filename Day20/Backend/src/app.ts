import type { Request, Response, NextFunction } from "express";
import express from "express";
import { projectRoutes } from "./modules/project/project.routes.js";
import { authRoutes } from "./modules/auth/auth.routes.js";
import { issueRoutes } from "./modules/issues/issue.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";
import { notFoundHandler } from "./middleware/error.middleware.js";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  }),
);
app.get("/health", (req: Request, res: Response, next: NextFunction) => {
  res.status(200).json({
    status: "Ok",
    message: "success",
  });
});

app.use("/api/auth", authRoutes);
app.use("/projects", projectRoutes);
app.use("/issues", issueRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
