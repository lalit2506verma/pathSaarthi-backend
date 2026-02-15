import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

class PrismaManager {
  static instance;

  constructor() {
    throw new Error("Use PrismaManager.getInstance()");
  }

  static getInstance() {
    if (!PrismaManager.instance) {
      const adapter = new PrismaMariaDb(process.env.DATABASE_URL);
      PrismaManager.instance = new PrismaClient({ adapter });
    }
    return PrismaManager.instance;
  }
}

const prisma = PrismaManager.getInstance();
export { prisma };
