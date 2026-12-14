import {
  createCipheriv,
  createDecipheriv,
  createHash,
  createHmac,
  randomBytes,
  randomInt,
  scryptSync,
  timingSafeEqual,
} from 'node:crypto';
import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';

const BCRYPT_ROUNDS = env.isProduction ? 12 : 10;

export const hashPassword = (plain: string): Promise<string> => bcrypt.hash(plain, BCRYPT_ROUNDS);

export const verifyPassword = (plain: string, hash: string): Promise<boolean> => bcrypt.compare(plain, hash);

export const sha256Hex = (value: string): string => createHash('sha256').update(value).digest('hex');

/** URL safe random token, suitable for refresh tokens and password resets. */
export const randomToken = (bytes = 32): string => randomBytes(bytes).toString('base64url');

const CODE_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

/** Human friendly, unambiguous random code (no 0/O/1/I). */
export const randomCode = (length: number): string => {
  let out = '';
  for (let index = 0; index < length; index += 1) {
    out += CODE_ALPHABET[randomInt(0, CODE_ALPHABET.length)];
  }
  return out;
};

const qrKey = (): Buffer => scryptSync(env.JWT_ACCESS_SECRET, 'festic-qr-v1', 32);

/** Signs an arbitrary string with the QR/asset HMAC key. */
export const hmacSign = (payload: string): string =>
  createHmac('sha256', qrKey()).update(payload).digest('base64url');

export const hmacVerify = (payload: string, signature: string): boolean => {
  const expected = Buffer.from(hmacSign(payload));
  const provided = Buffer.from(signature);
  if (expected.length !== provided.length) return false;
  return timingSafeEqual(expected, provided);
};

const encryptionKey = (): Buffer => scryptSync(env.JWT_ACCESS_SECRET, 'festic-secrets-v1', 32);

/** AES-256-GCM encryption for values that must be recoverable (e.g. bank accounts). */
export const encryptSecret = (plain: string): string => {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', encryptionKey(), iv);
  const encrypted = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return [iv.toString('base64url'), tag.toString('base64url'), encrypted.toString('base64url')].join('.');
};

export const decryptSecret = (payload: string): string => {
  const [ivPart, tagPart, dataPart] = payload.split('.');
  if (!ivPart || !tagPart || !dataPart) throw new Error('Malformed encrypted payload');
  const decipher = createDecipheriv('aes-256-gcm', encryptionKey(), Buffer.from(ivPart, 'base64url'));
  decipher.setAuthTag(Buffer.from(tagPart, 'base64url'));
  return Buffer.concat([decipher.update(Buffer.from(dataPart, 'base64url')), decipher.final()]).toString('utf8');
};

export const maskAccountNumber = (accountNumber: string): string =>
  `••••${accountNumber.replace(/\s/g, '').slice(-4)}`;

export const constantTimeEquals = (a: string, b: string): boolean => {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
};
