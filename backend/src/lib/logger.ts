import winston from 'winston';
import { env } from '../config/env.js';

const { combine, timestamp, printf, colorize, errors, json, splat } = winston.format;

const devFormat = printf((info) => {
  const { level, message, timestamp: ts, stack, ...rest } = info as Record<string, unknown> & {
    level: string;
    message: unknown;
    timestamp: string;
    stack?: string;
  };
  const extra = Object.keys(rest).length > 0 ? ` ${JSON.stringify(rest)}` : '';
  const body = stack ?? String(message);
  return `${ts} ${level} ${body}${extra}`;
});

export const logger = winston.createLogger({
  level: env.isTest ? 'error' : env.LOG_LEVEL,
  format: combine(
    errors({ stack: true }),
    splat(),
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss.SSS' }),
    env.isProduction ? json() : combine(colorize({ all: false }), devFormat),
  ),
  defaultMeta: { service: 'festic-api' },
  transports: [new winston.transports.Console({ handleExceptions: false })],
  exitOnError: false,
});

export const httpLogger = (): winston.Logger =>
  logger.child({ scope: 'http' }) as unknown as winston.Logger;
