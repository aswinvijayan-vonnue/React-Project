import { issueController } from "./issue.controller.js";
import { Router } from "express";

export const issueRoutes = Router();

issueRoutes.get("/", (req, res, next) =>
  issueController.getAllIssues(req, res).catch(next),
);
issueRoutes.get("/:issueId", (req, res, next) =>
  issueController.getIssueById(req, res).catch(next),
);
