import { AuthService } from "./auth.service.js";
import type { Request, Response } from "express";
import type { LoginInput, RegisterInput } from "./auth.schema.js";
import type { AuthenticatedRequest } from "../../../types/types.js";

const authService = new AuthService();

class AuthController {
  async register(req: Request, res: Response) {
    console.log("Inside controller", req.body);
    const result = await authService.register(req.body as RegisterInput);
    res.status(201).json({
      success: true,
      message: "Registered successfully",
      payload: result,
    });
  }

  async login(req: Request, res: Response) {
    console.log(req.body);
    const result = await authService.login(req.body as LoginInput);
    res.status(200).json({
      success: true,
      message: "Logged in successfully",
      payload: result,
    });
  }
  async getInfo(req: Request, res: Response) {
    const id = (req as AuthenticatedRequest).user!.userId;
    const result = await authService.getUserInfo(parseInt(id));
    console.log(result);
    res.status(200).json({
      success: true,
      message: "Retrieved successfully",
      payload: result
    });
  }
}

export const authController = new AuthController();
