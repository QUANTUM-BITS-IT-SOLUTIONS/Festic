/**
 * One-shot database tasks against the embedded local PostgreSQL cluster.
 *
 * Boots the cluster in-process, runs the requested Prisma task, then shuts the
 * cluster down. This keeps `npm run setup` a single command with no background
 * processes left behind.
 *
 *   tsx scripts/setup-db.ts                # apply migrations + seed  (npm run db:setup)
 *   tsx scripts/setup-db.ts migrate-dev    # create/amend migrations from the schema
 *   tsx scripts/setup-db.ts migrate-deploy # apply pending migrations only
 *   tsx scripts/setup-db.ts seed           # seed only
 *   tsx scripts/setup-db.ts studio         # open Prisma Studio (foreground)
 */
import { spawn } from 'node:child_process';
import { backendRoot, connectionUrl, log, startCluster, stopCluster } from './lib/cluster.js';

const runNpmScript = (script: string, args: string[] = []): Promise<number> =>
  new Promise((resolve, reject) => {
    const child = spawn('npm', ['run', script, '--', ...args], {
      cwd: backendRoot,
      stdio: 'inherit',
      shell: true,
      env: { ...process.env, DATABASE_URL: connectionUrl() },
    });
    child.on('error', reject);
    child.on('exit', (code) => resolve(code ?? 1));
  });

const tasks: Record<string, { description: string; steps: () => Promise<number>[]; keepAlive?: boolean }> = {
  default: {
    description: 'apply migrations and seed development data',
    steps: () => [() => runNpmScript('prisma:migrate:deploy'), () => runNpmScript('prisma:seed')],
  },
  'migrate-dev': {
    description: 'create or amend migrations from the Prisma schema',
    steps: () => [() => runNpmScript('prisma:migrate:dev', process.argv.slice(3))],
  },
  'migrate-deploy': {
    description: 'apply pending migrations',
    steps: () => [() => runNpmScript('prisma:migrate:deploy')],
  },
  seed: {
    description: 'seed development data',
    steps: () => [() => runNpmScript('prisma:seed')],
  },
  studio: {
    description: 'open Prisma Studio',
    keepAlive: true,
    steps: () => [() => runNpmScript('prisma:studio')],
  },
};

const main = async () => {
  const taskName = process.argv[2] ?? 'default';
  const task = tasks[taskName];
  if (!task) {
    process.stderr.write(`Unknown database task "${taskName}". Available: ${Object.keys(tasks).join(', ')}\n`);
    process.exit(1);
  }

  log(`${task.description} (DATABASE_URL=${connectionUrl()})`);

  const cluster = await startCluster();

  let exitCode = 0;
  try {
    for (const step of task.steps()) {
      const code = await step();
      if (code !== 0) {
        exitCode = code;
        break;
      }
    }
  } finally {
    if (!task.keepAlive) {
      log('shutting the local PostgreSQL cluster down');
      await stopCluster(cluster);
    } else {
      const shutDown = async () => {
        await stopCluster(cluster);
        process.exitCode = 0;
      };
      process.on('SIGINT', () => void shutDown());
      process.on('SIGTERM', () => void shutDown());
    }
  }

  if (!task.keepAlive) process.exitCode = exitCode;
};

main().catch((error: unknown) => {
  process.stderr.write(`[festic-db] ${error instanceof Error ? error.message : String(error)}\n`);
  process.exit(1);
});
