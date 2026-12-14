import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { createApp } from './app.js';
import { assertProductionSafety, env, repoRootPath } from './config/env.js';
import { startReservationSweep, stopReservationSweep } from './jobs/reservation-sweep.js';
import { logger } from './lib/logger.js';
import { connectDatabase, disconnectDatabase } from './lib/prisma.js';
import { verifyEmailTransport } from './services/email.service.js';

const bootstrap = async (): Promise<void> => {
  assertProductionSafety();

  if (env.STORAGE_DRIVER === 'local') {
    await mkdir(path.join(repoRootPath, 'backend', 'uploads'), { recursive: true });
  }

  await connectDatabase();

  await verifyEmailTransport().catch((error) =>
    logger.warn('Email transport verification failed', {
      error: error instanceof Error ? error.message : error,
    }),
  );

  const app = createApp();

  const server = app.listen(env.PORT, () => {
    logger.info(`Festic API listening on http://localhost:${env.PORT} (${env.NODE_ENV})`);
  });

  startReservationSweep();

  let shuttingDown = false;

  const shutdown = (signal: string): void => {
    if (shuttingDown) return;
    shuttingDown = true;
    logger.info(`received ${signal}, shutting down gracefully`);

    stopReservationSweep();

    server.close(() => {
      void disconnectDatabase().finally(() => process.exit(0));
    });

    // Failsafe: never hang forever waiting for in-flight sockets to drain.
    setTimeout(() => process.exit(1), 10_000).unref();
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
};

bootstrap().catch((error) => {
  logger.error('Fatal startup error', {
    error: error instanceof Error ? error.message : error,
    stack: error instanceof Error ? error.stack : undefined,
  });
  process.exitCode = 1;
});
