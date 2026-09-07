import { issueController } from "./issue.controller.js";
import { Router } from "express";
import { requireAuth } from "../../middleware/auth.middleware.js";

export const issueRoutes = Router();

issueRoutes.get("/", (req, res, next) =>
  issueController.getAllIssues(req, res).catch(next),
);
issueRoutes.get("/:issueId",requireAuth, (req, res, next) =>
  issueController.getIssueById(req, res).catch(next),
);
