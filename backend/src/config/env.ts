import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { z } from 'zod';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..', '..', '..');

// Root `.env` is the single source of truth. `.env.local` and a backend local
// `.env` may add overrides without ever being committed.
for (const candidate of [
  path.join(repoRoot, '.env'),
  path.join(repoRoot, '.env.local'),
  path.join(repoRoot, 'backend', '.env'),
]) {
  if (existsSync(candidate)) dotenv.config({ path: candidate, override: false });
}

const stringish = (defaultValue: string) =>
  z
    .string()
    .optional()
    .transform((value) => (value === undefined || value.trim() === '' ? defaultValue : value.trim()));

const numberish = (defaultValue: number) =>
  z
    .string()
    .optional()
    .transform((value) => (value === undefined || value.trim() === '' ? defaultValue : Number(value)))
    .pipe(z.number().finite().nonnegative());

const booleanish = (defaultValue: boolean) =>
  z
    .string()
    .optional()
    .transform((value) =>
      value === undefined || value.trim() === '' ? defaultValue : ['1', 'true', 'yes', 'on'].includes(value.toLowerCase()),
    );

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),

  PORT: numberish(4000).pipe(z.number().int().min(1).max(65535)),
  API_BASE_URL: stringish('http://localhost:4000'),
  WEB_BASE_URL: stringish('http://localhost:5173'),

  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),

  JWT_ACCESS_SECRET: z.string().min(32, 'JWT_ACCESS_SECRET must be at least 32 characters'),
  JWT_REFRESH_SECRET: z.string().min(32, 'JWT_REFRESH_SECRET must be at least 32 characters'),
  JWT_ACCESS_TTL: stringish('15m'),
  JWT_REFRESH_TTL: stringish('30d'),

  COOKIE_SECURE: booleanish(false),
  COOKIE_DOMAIN: stringish(''),
  CSRF_SECRET: z.string().min(16, 'CSRF_SECRET must be at least 16 characters'),
  CORS_ORIGINS: stringish('http://localhost:5173,http://127.0.0.1:5173'),

  RATE_LIMIT_WINDOW_MS: numberish(60_000),
  RATE_LIMIT_MAX: numberish(300),
  AUTH_RATE_LIMIT_MAX: numberish(20),

  STORAGE_DRIVER: z.enum(['local', 's3']).default('local'),
  S3_ENDPOINT: stringish(''),
  S3_REGION: stringish('ap-south-1'),
  S3_BUCKET: stringish('festic-assets'),
  S3_ACCESS_KEY_ID: stringish(''),
  S3_SECRET_ACCESS_KEY: stringish(''),
  S3_FORCE_PATH_STYLE: booleanish(false),
  S3_PUBLIC_BASE_URL: stringish(''),

  PAYMENT_PROVIDER: z.enum(['razorpay', 'manual']).default('razorpay'),
  RAZORPAY_KEY_ID: stringish(''),
  RAZORPAY_KEY_SECRET: stringish(''),
  RAZORPAY_WEBHOOK_SECRET: stringish(''),

  PLATFORM_FEE_PERCENT: numberish(4),
  PLATFORM_FEE_FLAT_PAISE: numberish(1500),
  GST_PERCENT: numberish(18),
  PLATFORM_GSTIN: stringish(''),

  EMAIL_PROVIDER: z.enum(['console', 'smtp']).default('console'),
  EMAIL_FROM: stringish('Festic <tickets@festic.in>'),
  SMTP_HOST: stringish(''),
  SMTP_PORT: numberish(587),
  SMTP_SECURE: booleanish(false),
  SMTP_USER: stringish(''),
  SMTP_PASSWORD: stringish(''),

  LOG_LEVEL: z.enum(['error', 'warn', 'info', 'http', 'debug']).default('info'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  const issues = parsed.error.issues
    .map((issue) => `  - ${issue.path.join('.') || '(root)'}: ${issue.message}`)
    .join('\n');
  throw new Error(
    `Invalid environment configuration. Copy .env.example to .env and fill in the values.\n${issues}`,
  );
}

const raw = parsed.data;

export const env = {
  ...raw,
  isProduction: raw.NODE_ENV === 'production',
  isDevelopment: raw.NODE_ENV === 'development',
  isTest: raw.NODE_ENV === 'test',
  corsOrigins: raw.CORS_ORIGINS.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  cookieDomain: raw.COOKIE_DOMAIN || undefined,
  s3PublicBaseUrl: raw.S3_PUBLIC_BASE_URL || undefined,
} as const;

/** Guards that only matter for real deployments. */
export const assertProductionSafety = (): void => {
  if (!env.isProduction) return;

  const problems: string[] = [];
  const weak = (value: string) => value.length < 48 || /replace-with|changeme|secret/i.test(value);

  if (weak(env.JWT_ACCESS_SECRET)) problems.push('JWT_ACCESS_SECRET must be a long random value in production');
  if (weak(env.JWT_REFRESH_SECRET)) problems.push('JWT_REFRESH_SECRET must be a long random value in production');
  if (weak(env.CSRF_SECRET)) problems.push('CSRF_SECRET must be a long random value in production');
  if (!env.COOKIE_SECURE) problems.push('COOKIE_SECURE must be true in production (HTTPS only cookies)');
  if (env.CORS_ORIGINS.includes('localhost')) problems.push('CORS_ORIGINS must not include localhost in production');
  if (env.PAYMENT_PROVIDER === 'razorpay') {
    if (!env.RAZORPAY_KEY_ID) problems.push('RAZORPAY_KEY_ID is required when PAYMENT_PROVIDER=razorpay');
    if (!env.RAZORPAY_KEY_SECRET) problems.push('RAZORPAY_KEY_SECRET is required when PAYMENT_PROVIDER=razorpay');
    if (!env.RAZORPAY_WEBHOOK_SECRET) {
      problems.push('RAZORPAY_WEBHOOK_SECRET is required so webhook signatures can be verified');
    }
  }

  if (problems.length > 0) {
    throw new Error(`Unsafe production configuration:\n${problems.map((p) => `  - ${p}`).join('\n')}`);
  }
};

/** True when real payment capture is possible (keys configured). */
export const paymentsAreConfigured = (): boolean =>
  Boolean(env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET);

export const repoRootPath = repoRoot;
