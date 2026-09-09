import { prisma } from "../../lib/prisma.js";

export class ProjectService {
  async getAllProject() {
    const projects = await prisma.project.findMany({
      include: { assignedTo: true },
    });
    const count = await prisma.project.count();
    return { projects, total: count };
  }
}
