// prisma/seed.ts — optional seed data
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("password123", 12);
  const user = await prisma.user.upsert({
    where: { email: "demo@resumegenie.ai" },
    update: {},
    create: { name: "Demo User", email: "demo@resumegenie.ai", password },
  });
  console.log("Seeded demo user:", user.email);
}

main().catch(console.error).finally(() => prisma.$disconnect());
