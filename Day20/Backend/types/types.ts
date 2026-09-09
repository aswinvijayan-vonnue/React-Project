import type { ROLE } from "../generated/prisma/enums.js";
import type { Request } from "express";
export type AuthUser = {
  userId: string;
  role: ROLE;
};

export type AuthenticatedRequest = Request & {
  user?: AuthUser;
};
