import { prisma } from "../../lib/prisma.js";
import bcrypt from "bcrypt";
import { Unauthorized } from "../../utils/error.js";
import type { RegisterInput, LoginInput } from "./auth.schema.js";
import type { User } from "../../../generated/prisma/client.js";
import { signToken } from "../../utils/jwt.js";

function toSafeUser(data: User) {
  return {
    id: data.id,
    email: data.email,
    name: data.name,
    role: data.role,
  };
}
export class AuthService {
  async login(input: LoginInput) {
    const user = await prisma.user.findUnique({
      where: { email: input.email },
    });
    if (!user) throw new Unauthorized("Invalid username or password");
    const isCorrect = await bcrypt.compare(input.password, user.password);
    if (!isCorrect) throw new Unauthorized("Invalid username or password");
    return {
      data: toSafeUser(user),
      token: signToken({ userId: user.id, role: user.role }),
    };
  }
  async register(input: RegisterInput) {
    const user = await prisma.user.findUnique({
      where: { email: input.email },
    });
    const hashedPass = await bcrypt.hash(input.password, 10);
    if (user) throw new Unauthorized("This email already registered");
    const res = await prisma.user.create({
      data: {
        name: input.name,
        email: input.email,
        password: hashedPass,
        role: input.role,
      },
    });
    console.log(res);
    return {
      data: toSafeUser(res),
      token: signToken({ userId: res.id, role: res.role }),
    };
  }

  async getUserInfo(id: number) {
    const user = await prisma.user.findUnique({ where: { id } });
    return {
      data: toSafeUser(user!),
    };
  }
}
