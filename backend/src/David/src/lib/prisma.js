import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const databaseUrl = process.env.DATABASE_URL?.trim();

if (!databaseUrl) {
  throw new Error(
    "A variável DATABASE_URL não foi encontrada ou está vazia no arquivo .env."
  );
}

const globalForPrisma = globalThis;

function createPrismaClient() {
  const adapter = new PrismaPg({
    connectionString: databaseUrl,
  });

  return new PrismaClient({
    adapter,
  });
}

export const prisma =
  globalForPrisma.__prismaClient ??
  createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.__prismaClient = prisma;
}