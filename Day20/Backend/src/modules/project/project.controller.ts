import type { Request, Response } from "express";
import { ProjectService } from "./project.services.js";

const projectService = new ProjectService();

class ProjectController {
  async getAllProjects(req: Request, res: Response) {
    const result = await projectService.getAllProject();
    res.status(200).json({
      success: true,
      data: result.projects,
      count: result.total,
    });
  }
}

export const projectController = new ProjectController();
