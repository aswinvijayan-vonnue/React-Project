import type { Request, Response } from "express";
import { IssueService } from "./issue.services.js";
import { ValidationError } from "../../utils/error.js";

const issueService = new IssueService();

class IssueController {
  async getAllIssues(req: Request, res: Response) {
    const response = await issueService.getAllIssues();
    res.status(200).json({
      success: true,
      data: response.issues,
      count: response.count,
    });
  }

  async getIssueById(req: Request, res: Response) {
    const issueId = Array.isArray(req.params.issueId)
      ? req.params.issueId[0]
      : req.params.issueId;
    if (!issueId || !issueId.trim())
      throw new ValidationError("Invalid issue id");
    const result = await issueService.getIssueById(issueId);
    res.status(200).json({
      success: true,
      data: result,
    });
  }
}
export const issueController = new IssueController();
