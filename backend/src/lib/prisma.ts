import { PrismaClient } from '@prisma/client';
import { env } from '../config/env.js';
import { logger } from './logger.js';

const globalForPrisma = globalThis as unknown as { __festicPrisma?: PrismaClient };

export const prisma =
  globalForPrisma.__festicPrisma ??
  new PrismaClient({
    datasources: { db: { url: env.DATABASE_URL } },
    log: env.isProduction
      ? [{ emit: 'event', level: 'error' }]
      : [
          { emit: 'event', level: 'error' },
          { emit: 'event', level: 'warn' },
        ],
  });

prisma.$on('error' as never, (event: unknown) => {
  logger.error('Prisma error', { event: event as Record<string, unknown> });
});

if (!env.isProduction) globalForPrisma.__festicPrisma = prisma;

/** Connects with exponential backoff so the API can start alongside the database. */
export const connectDatabase = async (attempts = 10): Promise<void> => {
  let lastError: unknown;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      await prisma.$connect();
      logger.info('database connection established');
      return;
    } catch (error) {
      lastError = error;
      const delay = Math.min(500 * 2 ** (attempt - 1), 5_000);
      logger.warn(`database unavailable (attempt ${attempt}/${attempts}), retrying in ${delay}ms`);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
  throw lastError instanceof Error ? lastError : new Error('Unable to connect to the database');
};

export const disconnectDatabase = async (): Promise<void> => {
  await prisma.$disconnect();
};

export type TransactionClient = Omit<
  PrismaClient,
  '$connect' | '$disconnect' | '$on' | '$transaction' | '$use' | '$extends'
>;
