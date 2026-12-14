/**
 * Shared helpers for booting the local embedded PostgreSQL cluster.
 * Used by `embedded-pg.ts` (long running keeper) and `setup-db.ts` (one shot
 * migration + seed runner).
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import EmbeddedPostgres from 'embedded-postgres';

const here = path.dirname(fileURLToPath(import.meta.url));
export const repoRoot = path.resolve(here, '..', '..', '..');
export const backendRoot = path.resolve(here, '..', '..');

for (const envFile of [path.join(repoRoot, '.env'), path.join(backendRoot, '.env')]) {
  if (existsSync(envFile)) dotenv.config({ path: envFile, override: false });
}

export interface ClusterConfig {
  port: number;
  user: string;
  password: string;
  database: string;
  baseDir: string;
  dataDir: string;
  pidFile: string;
  logFile: string;
}

const baseDir = path.resolve(repoRoot, process.env.PG_DATA_DIR ?? '.pgdata');

export const config: ClusterConfig = {
  port: Number(process.env.PG_PORT ?? 55432),
  user: process.env.PG_USER ?? 'festic',
  password: process.env.PG_PASSWORD ?? 'festic',
  database: process.env.PG_DATABASE ?? 'festic',
  baseDir,
  dataDir: path.join(baseDir, 'pg'),
  pidFile: path.join(baseDir, 'festic-pg.pid.json'),
  logFile: path.join(baseDir, 'festic-pg.log'),
};

export const connectionUrl = (): string =>
  process.env.DATABASE_URL ??
  `postgresql://${config.user}:${config.password}@localhost:${config.port}/${config.database}?schema=public`;

export const log = (message: string): void => {
  process.stdout.write(`[festic-db] ${message}\n`);
};

export const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

export const portIsOpen = (port: number, host = '127.0.0.1', timeout = 1200): Promise<boolean> =>
  new Promise((resolve) => {
    const socket = net.connect({ port, host });
    const finish = (result: boolean) => {
      socket.removeAllListeners();
      socket.destroy();
      resolve(result);
    };
    socket.setTimeout(timeout);
    socket.once('connect', () => finish(true));
    socket.once('timeout', () => finish(false));
    socket.once('error', () => finish(false));
  });

export const waitForPort = async (port: number, timeoutMs = 90_000): Promise<void> => {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (await portIsOpen(port)) return;
    await sleep(500);
  }
  throw new Error(`PostgreSQL did not start listening on port ${port} within ${timeoutMs}ms`);
};

export const readPid = (): number | null => {
  if (!existsSync(config.pidFile)) return null;
  try {
    const parsed = JSON.parse(readFileSync(config.pidFile, 'utf8')) as { pid?: number };
    return typeof parsed.pid === 'number' ? parsed.pid : null;
  } catch {
    return null;
  }
};

export const isProcessAlive = (pid: number): boolean => {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
};

/**
 * Boots the cluster (initialising it on first run) and guarantees the target
 * database exists. Resolves with the live EmbeddedPostgres instance.
 */
export const startCluster = async (): Promise<EmbeddedPostgres> => {
  if (await portIsOpen(config.port)) {
    log(`a PostgreSQL instance is already listening on port ${config.port}`);
  }

  mkdirSync(config.dataDir, { recursive: true });

  const cluster = new EmbeddedPostgres({
    databaseDir: config.dataDir,
    port: config.port,
    user: config.user,
    password: config.password,
    persistent: true,
    autoRehydrateSymlinks: true,
    onLog: () => undefined,
    onError: (error) => process.stderr.write(`[festic-db] ${String(error)}\n`),
  });

  if (!existsSync(path.join(config.dataDir, 'PG_VERSION'))) {
    log(`initialising a new PostgreSQL cluster in ${config.dataDir}`);
    await cluster.initialise();
  }

  log(`starting PostgreSQL on port ${config.port}`);
  await cluster.start();
  await waitForPort(config.port);

  const client = cluster.getPgClient();
  await client.connect();
  const existing = await client.query('SELECT 1 FROM pg_database WHERE datname = $1', [config.database]);
  if (existing.rowCount === 0) {
    await client.query(`CREATE DATABASE "${config.database}"`);
    log(`created database "${config.database}"`);
  }
  await client.end();

  return cluster;
};

export const stopCluster = async (cluster: EmbeddedPostgres): Promise<void> => {
  try {
    await cluster.stop();
  } catch (error) {
    process.stderr.write(`[festic-db] stop failed: ${String(error)}\n`);
  }
  rmSync(config.pidFile, { force: true });
};

export const writePidFile = (): void => {
  mkdirSync(config.baseDir, { recursive: true });
  writeFileSync(
    config.pidFile,
    JSON.stringify(
      { pid: process.pid, port: config.port, database: config.database, startedAt: new Date().toISOString() },
      null,
      2,
    ),
  );
};

export const removeDataDir = (): void => {
  if (existsSync(config.baseDir)) {
    rmSync(config.baseDir, { recursive: true, force: true });
    log(`deleted ${config.baseDir}`);
  }
};
