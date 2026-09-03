import {
  ROLE,
  STATUS,
  ISSUESTATE,
  PRIORITY,
} from "../generated/prisma/client.js";
import { prisma } from "../src/lib/prisma.js";

type SeedUser = {
  id: number;
  name: string;
  email: string;
  password: string;
  role: ROLE;
};
type SeedProject = {
  id: string;
  title: string;
  description: string;
  assigneeId: number;
  status: STATUS;
};

type SeedIssue = {
  id: string;
  title: string;
  description: string;
  raisedById: number;
  duedate: Date;
  status: ISSUESTATE;
  priority: PRIORITY;
  relatedProjectId: string;
};

const users: SeedUser[] = [
  {
    id: 5,
    name: "Amina",
    email: "amina@gmail.com",
    password: "Amina@123",
    role: ROLE.DEVELOPER,
  },
  {
    id: 10,
    name: "Priya",
    email: "priya@gmail.com",
    password: "Priya@123",
    role: ROLE.GUEST,
  },
  {
    id: 20,
    name: "Rohan",
    email: "rohan@gmail.com",
    password: "Rohan@123",
    role: ROLE.MANAGER,
  },
  {
    id: 25,
    name: "Lana",
    email: "lana@gmail.com",
    password: "Lana@123",
    role: ROLE.MANAGER,
  },
];

const projects: SeedProject[] = [
  {
    id: "project1",
    title: "Find My Dr",
    description: "Web based appliction",
    status: STATUS.ACTIVE,
    assigneeId: 20,
  },
  {
    id: "project2",
    title: "Prisma-Project",
    description: "Project created by using prisma",
    status: STATUS.CLOSED,
    assigneeId: 25,
  },
  {
    id: "project3",
    title: "React-Project",
    description: "Frontend project using react",
    status: STATUS.ACTIVE,
    assigneeId: 25,
  },
  {
    id: "project4",
    title: "Backend-Assessment",
    description: "backend project using MERN",
    status: STATUS.ACTIVE,
    assigneeId: 20,
  },
];

const issues: SeedIssue[] = [
  {
    id: "issue-102",
    title: "Dark mode toggle resets on page refresh",
    description:
      "The selected dark mode preference is lost whenever the page is refreshed, causing the interface to revert to the default theme.",
    status: ISSUESTATE.IN_PROGRESS,
    priority: PRIORITY.MEDIUM,
    raisedById: 10,
    relatedProjectId: "project4",
    duedate: new Date("2026-08-30"),
  },
  {
    id: "issue-103",
    title: "Login button not responding on mobile Safari",
    description:
      "The login button does not respond when tapped on devices using mobile Safari",
    status: ISSUESTATE.IN_PROGRESS,
    priority: PRIORITY.HIGH,
    raisedById: 5,
    relatedProjectId: "project3",
    duedate: new Date("2026-08-30"),
  },
  {
    id: "issue-104",
    title: "Contrast ratio fails WCAG AA on card headings",
    description:
      "Card headings do not meet the minimum WCAG AA contrast ratio requirements, making the text difficult to read for some users.",
    status: ISSUESTATE.COMPLETED,
    priority: PRIORITY.LOW,
    raisedById: 10,
    relatedProjectId: "project3",
    duedate: new Date("2026-09-10"),
  },
];

async function main() {
  for (const ind of users) {
    await prisma.user.upsert({
      where: { id: ind.id },
      update: ind,
      create: ind,
    });
  }
  for (const pr of projects) {
    await prisma.project.upsert({
      where: { id: pr.id },
      update: pr,
      create: pr,
    });
  }
  for (const iss of issues) {
    await prisma.issue.upsert({
      where: { id: iss.id },
      update: iss,
      create: iss,
    });
  }
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
