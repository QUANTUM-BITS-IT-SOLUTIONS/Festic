/**
 * Embedded PostgreSQL manager for local development.
 *
 * Festic targets PostgreSQL everywhere. On machines without a system PostgreSQL
 * or Docker this boots a real PostgreSQL cluster from the `embedded-postgres`
 * binaries so migrations, seeds and the API all run against genuine Postgres
 * (real enums, row locks and transactions).
 *
 * Commands
 *   serve   (default)  run PostgreSQL in the foreground, held open by this process.
 *                      Used by `npm run dev` orchestration and by `npm run db:up`.
 *   up                 start PostgreSQL detached (background) and return once ready.
 *   down               stop the detached cluster.
 *   status             report whether the cluster is accepting connections.
 *   reset              stop the cluster and delete its data directory.
 *
 * In production set DATABASE_URL to your managed PostgreSQL and never run this.
 */
import { spawn } from 'node:child_process';
import { openSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import {
  backendRoot,
  config,
  connectionUrl,
  isProcessAlive,
  log,
  portIsOpen,
  readPid,
  removeDataDir,
  sleep,
  startCluster,
  stopCluster,
  waitForPort,
  writePidFile,
} from './lib/cluster.js';

const scriptPath = fileURLToPath(import.meta.url);

/** Foreground keeper: starts Postgres and holds the process open until signalled. */
const serve = async (): Promise<void> => {
  const cluster = await startCluster();
  writePidFile();

  log(`ready -> ${connectionUrl()}`);
  log('press Ctrl+C to stop (or run `npm run db:down` for a detached cluster)');

  const keepAlive = setInterval(() => undefined, 1 << 30);
  let stopping = false;

  const shutDown = async () => {
    if (stopping) return;
    stopping = true;
    clearInterval(keepAlive);
    log('stopping PostgreSQL');
    await stopCluster(cluster);
    process.exitCode = 0;
  };

  process.on('SIGINT', () => void shutDown());
  process.on('SIGTERM', () => void shutDown());
  process.on('SIGHUP', () => void shutDown());
};

/** Starts the cluster detached so the calling terminal can be released. */
const upDetached = async (): Promise<void> => {
  if (await portIsOpen(config.port)) {
    log(`already running on port ${config.port}`);
    return;
  }

  const existingPid = readPid();
  if (existingPid && isProcessAlive(existingPid)) {
    log(`stale keeper process ${existingPid} detected, stopping it first`);
    spawn('taskkill', ['/pid', String(existingPid), '/T', '/F'], { stdio: 'ignore', shell: true });
    await sleep(1500);
  }

  const out = openSync(config.logFile, 'a');
  const child = spawn(process.execPath, ['--import', 'tsx', scriptPath, 'serve'], {
    cwd: backendRoot,
    detached: true,
    stdio: ['ignore', out, out],
    shell: false,
  });
  child.unref();

  await waitForPort(config.port, 120_000);
  log(`ready -> ${connectionUrl()}`);
};

const down = async (): Promise<void> => {
  const pid = readPid();
  if (!pid) {
    if (await portIsOpen(config.port)) {
      log('a PostgreSQL instance is listening but was not started by Festic. Leaving it untouched.');
      return;
    }
    log('not running');
    return;
  }
  log(`stopping (pid ${pid})`);
  if (process.platform === 'win32') {
    spawn('taskkill', ['/pid', String(pid), '/T', '/F'], { stdio: 'ignore', shell: true });
  } else {
    try {
      process.kill(-pid, 'SIGTERM');
    } catch {
      process.kill(pid, 'SIGTERM');
    }
  }
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    if (!(await portIsOpen(config.port))) break;
    await sleep(400);
  }
  log('stopped');
};

const status = async (): Promise<void> => {
  const running = await portIsOpen(config.port);
  log(running ? `listening on port ${config.port}` : `not listening on port ${config.port}`);
  if (!running) process.exitCode = 1;
};

const reset = async (): Promise<void> => {
  await down();
  removeDataDir();
};

const command = process.argv[2] ?? 'serve';

const main = async () => {
  switch (command) {
    case 'serve':
    case 'up:foreground':
      await serve();
      break;
    case 'up':
    case 'up:detach':
      await upDetached();
      break;
    case 'down':
      await down();
      break;
    case 'status':
      await status();
      break;
    case 'reset':
      await reset();
      break;
    default:
      process.stderr.write(`Unknown command: ${command}\n`);
      process.exit(1);
  }
};

main().catch((error: unknown) => {
  process.stderr.write(`[festic-db] ${error instanceof Error ? error.message : String(error)}\n`);
  process.exit(1);
});
