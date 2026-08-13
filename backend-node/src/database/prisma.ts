import { PrismaPg } from '@prisma/adapter-pg';

import { PrismaClient } from '../../generated/prisma/client.js';

import { env } from '../config/env.js';

const adapter = new PrismaPg({
  connectionString: env.DATABASE_URL,
});

const createPrismaClient = () =>
  new PrismaClient({
    adapter,
  });

type PrismaClientInstance =
  ReturnType<typeof createPrismaClient>;

const globalForPrisma =
  globalThis as unknown as {
    prisma?: PrismaClientInstance;
  };

export const prisma =
  globalForPrisma.prisma ??
  createPrismaClient();

if (env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}