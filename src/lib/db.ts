// lib/db.ts
import { PrismaClient } from "../generated/prisma/client";

declare global {
  var prisma: PrismaClient | undefined;
}

export function getPrisma(): PrismaClient {
  if (process.env.NODE_ENV !== "production") {
    // Use global prisma in development to avoid multiple instances
    if (!global.prisma) {
      global.prisma = new PrismaClient({
        log: ["query"],
      });
    }
    return global.prisma;
  }

  // Production: always create a new instance
  return new PrismaClient({
    log: ["query"],
  });
}
