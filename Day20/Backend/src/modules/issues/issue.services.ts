import { includes } from "zod";
import { prisma } from "../../lib/prisma.js";
import { NotFoundError } from "../../utils/error.js";

export class IssueService {
  async getAllIssues() {
    const issues = await prisma.issue.findMany({
      include: {
        raisedBy: true,
        relatedProject: true,
      },
    });
    const total = await prisma.issue.count();
    return { issues, count: total };
  }
  async getIssueById(id: string) {
    const issue = await prisma.issue.findUnique({
      where: { id },
      include: {
        raisedBy: true,
        relatedProject: true,
      },
    });
    if (!issue) throw new NotFoundError(`Issue with id:${id} not found`);
    return issue;
  }
}
