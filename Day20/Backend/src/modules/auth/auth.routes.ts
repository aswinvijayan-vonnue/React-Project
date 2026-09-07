import { Router } from "express";
import { authController } from "./auth.controller.js";
import { requireAuth } from "../../middleware/auth.middleware.js";
export const authRoutes = Router();

authRoutes.post("/login", (req, res, next) => {
  authController.login(req, res).catch(next);
});

authRoutes.post("/signup", (req, res, next) => {
  authController.register(req, res).catch(next);
});

authRoutes.get("/me", requireAuth, (req, res, next) =>
  authController.getInfo(req, res).catch(next),
);
