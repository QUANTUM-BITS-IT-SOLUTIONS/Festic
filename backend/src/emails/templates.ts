import { env } from '../config/env.js';

/**
 * Transactional email templates.
 *
 * Every template returns a subject, an HTML body and a plain-text fallback.
 * Markup is intentionally table based with inline styles so it renders
 * consistently across Gmail, Outlook and Apple Mail while staying on brand
 * (dark premium + neon gradient).
 */

export interface EmailContent {
  subject: string;
  html: string;
  text: string;
}

const COLORS = {
  bg: '#080812',
  panel: '#101020',
  purple: '#7546FF',
  pink: '#FF4FA3',
  white: '#FFFFFF',
  muted: '#A5A3B5',
  border: 'rgba(255,255,255,0.10)',
} as const;

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

interface LayoutRow {
  label: string;
  value: string;
}

interface LayoutInput {
  subject: string;
  preheader: string;
  heading: string;
  body: string[];
  rows?: LayoutRow[];
  cta?: { label: string; url: string };
  footnote?: string;
}

const renderHtml = ({ preheader, heading, body, rows = [], cta, footnote }: LayoutInput): string => {
  const rowsHtml = rows.length
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:20px 0 4px;border-collapse:collapse;">${rows
        .map(
          (row) =>
            `<tr><td style="padding:10px 0;border-bottom:1px solid ${COLORS.border};font-size:13px;color:${COLORS.muted};">${escapeHtml(
              row.label,
            )}</td><td align="right" style="padding:10px 0;border-bottom:1px solid ${COLORS.border};font-size:13px;font-weight:600;color:${COLORS.white};">${escapeHtml(
              row.value,
            )}</td></tr>`,
        )
        .join('')}</table>`
    : '';

  const ctaHtml = cta
    ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:26px 0 6px;"><tr><td style="border-radius:12px;background:linear-gradient(90deg,${COLORS.purple},${COLORS.pink});"><a href="${escapeHtml(
        cta.url,
      )}" style="display:inline-block;padding:14px 30px;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;letter-spacing:0.02em;">${escapeHtml(
        cta.label,
      )}</a></td></tr></table>`
    : '';

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="color-scheme" content="dark" />
<title>${escapeHtml(heading)}</title>
</head>
<body style="margin:0;padding:0;background:${COLORS.bg};font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
<span style="display:none;visibility:hidden;opacity:0;height:0;width:0;overflow:hidden;">${escapeHtml(preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${COLORS.bg};padding:32px 16px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:${COLORS.panel};border:1px solid ${COLORS.border};border-radius:20px;overflow:hidden;">
<tr><td style="height:4px;background:linear-gradient(90deg,${COLORS.purple},${COLORS.pink});"></td></tr>
<tr><td style="padding:32px 32px 0;">
<div style="font-size:20px;font-weight:800;letter-spacing:0.08em;color:${COLORS.white};">FESTIC</div>
<div style="margin-top:4px;font-size:12px;color:${COLORS.muted};">Your City. Your Events. Your Festic.</div>
</td></tr>
<tr><td style="padding:0 32px 32px;">
<h1 style="margin:18px 0 14px;font-size:22px;line-height:1.35;color:${COLORS.white};">${escapeHtml(heading)}</h1>
${body.map((paragraph) => `<p style="margin:0 0 14px;font-size:14px;line-height:1.7;color:${COLORS.muted};">${escapeHtml(paragraph)}</p>`).join('')}
${rowsHtml}
${ctaHtml}
${footnote ? `<p style="margin:18px 0 0;font-size:12px;line-height:1.6;color:${COLORS.muted};">${escapeHtml(footnote)}</p>` : ''}
</td></tr>
<tr><td style="padding:20px 32px;border-top:1px solid ${COLORS.border};font-size:11px;line-height:1.7;color:${COLORS.muted};">
Festic &middot; Alwar, Rajasthan, India<br />
You are receiving this email because you have a Festic account.
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
};

const renderText = ({ heading, body, rows = [], cta, footnote }: LayoutInput): string =>
  [
    heading,
    '',
    ...body,
    ...(rows.length ? ['', ...rows.map((row) => `${row.label}: ${row.value}`)] : []),
    ...(cta ? ['', `${cta.label}: ${cta.url}`] : []),
    ...(footnote ? ['', footnote] : []),
    '',
    'Festic - Your City. Your Events. Your Festic.',
    'Alwar, Rajasthan, India',
  ]
    .join('\n')
    .trim();

const build = (input: LayoutInput): EmailContent => ({
  subject: input.subject,
  html: renderHtml(input),
  text: renderText(input),
});

export const welcomeEmail = ({ fullName, city }: { fullName: string; city: string }): EmailContent =>
  build({
    subject: `Welcome to Festic, ${fullName}`,
    preheader: `Discover everything happening in ${city} and book in seconds.`,
    heading: `Welcome to Festic, ${fullName}`,
    body: [
      `Your account is ready. Festic is your guide to everything happening in ${city} - live music, comedy nights, food festivals, workshops and more.`,
      'Book with secure payments, get a QR ticket instantly and walk straight in.',
    ],
    cta: { label: 'Explore events', url: `${env.WEB_BASE_URL}/events` },
    footnote: 'Tip: enable event reminders in your profile so you never miss a night out.',
  });

export const passwordResetEmail = ({
  fullName,
  resetUrl,
  expiresInMinutes,
}: {
  fullName: string;
  resetUrl: string;
  expiresInMinutes: number;
}): EmailContent =>
  build({
    subject: 'Reset your Festic password',
    preheader: `This link expires in ${expiresInMinutes} minutes.`,
    heading: `Reset your password, ${fullName}`,
    body: [
      'We received a request to reset the password for your Festic account.',
      `If this was you, choose a new password using the button below. The link expires in ${expiresInMinutes} minutes and can only be used once.`,
    ],
    cta: { label: 'Choose a new password', url: resetUrl },
    footnote: "If you didn't request this, you can safely ignore this email - your password will not change.",
  });
