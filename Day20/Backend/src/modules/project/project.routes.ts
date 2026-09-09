import { projectController } from "./project.controller.js";
import { Router } from "express";

export const projectRoutes = Router();

projectRoutes.get("/", (req, res, next) =>
  projectController.getAllProjects(req, res).catch(next),
);
