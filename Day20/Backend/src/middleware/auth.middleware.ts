import type { Request, Response, NextFunction } from "express";
import { Unauthorized } from "../utils/error.js";
import { verifyToken } from "../utils/jwt.js";
import type { AuthenticatedRequest } from "../../types/types.js";
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization;
    console.log(authHeader);
    if (!authHeader?.startsWith("Bearer"))
      throw new Unauthorized("Unauthorized access noted");
    const token = authHeader.replace("Bearer ", "");
    const user = verifyToken(token);
    console.log(user);
    (req as AuthenticatedRequest).user = user;
    next();
  } catch (err) {
    next(new Unauthorized("Unauthorized access"));
  }
}
