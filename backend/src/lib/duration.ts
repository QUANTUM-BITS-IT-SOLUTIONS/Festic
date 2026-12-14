/**
 * Duration parsing for the compact TTL strings used across the API
 * (`"15m"`, `"30d"`, `"900"` seconds). Values are always resolved to
 * milliseconds so cookie lifetimes and token expiry cannot drift apart.
 */

const UNIT_MS: Record<string, number> = {
  ms: 1,
  s: 1_000,
  m: 60_000,
  h: 3_600_000,
  d: 86_400_000,
  w: 604_800_000,
};

export const parseDurationMs = (value: string, fallbackMs: number): number => {
  const trimmed = value.trim();
  const match = /^(\d+(?:\.\d+)?)\s*(ms|s|m|h|d|w)$/i.exec(trimmed);
  if (match) {
    const amount = Number(match[1]);
    const unit = UNIT_MS[match[2].toLowerCase()] ?? 1;
    return Math.round(amount * unit);
  }

  // A bare number is interpreted as seconds, matching Express cookie semantics.
  const seconds = Number(trimmed);
  return Number.isFinite(seconds) && seconds > 0 ? Math.round(seconds * 1_000) : fallbackMs;
};

export const parseDurationSeconds = (value: string, fallbackSeconds: number): number =>
  Math.max(1, Math.round(parseDurationMs(value, fallbackSeconds * 1_000) / 1_000));
