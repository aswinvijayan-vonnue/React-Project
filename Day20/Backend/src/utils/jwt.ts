import jwt from "jsonwebtoken";
import type { ROLE } from "../../generated/prisma/enums.js";
import type { AuthUser } from "../../types/types.js";

type jwtPayload = jwt.JwtPayload & AuthUser;

export function signToken(payload: { userId: number; role: ROLE }) {
  const secret = process.env.JWT_SECRET_KEY;
  const expiresIn = process.env.JWT_EXPIRES_IN;
  if (!secret) throw new Error("JWT secret is not set");
  return jwt.sign(payload, secret as jwt.Secret, {
    expiresIn: (expiresIn ?? "15m") as unknown as NonNullable<
      jwt.SignOptions["expiresIn"]
    >,
  });
}

export function verifyToken(token: string) {
  const secret = process.env.JWT_SECRET_KEY;
  if (!secret) throw new Error("JWT secret is not set");
  const decoded = jwt.verify(token, secret) as jwtPayload;
  return {
    userId: decoded.userId,
    role: decoded.role,
  };
}
