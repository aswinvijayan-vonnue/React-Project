import z, { email } from "zod";
import { ROLE } from "../../../generated/prisma/enums.js";

export const registerSchema = z.object({
  email: z.email(),
  password: z
    .string()
    .min(8)
    .max(100)
    .regex(/[A-Z]/, "Password must include atleast one uppercase"),
  name: z.string().min(1),
  role: z.nativeEnum(ROLE),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
