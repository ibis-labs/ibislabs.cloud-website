import crypto from 'crypto';
import type { ReadonlyRequestCookies } from 'next/dist/server/web/spec-extension/adapters/request-cookies';

export const QA_COOKIE_NAME = 'ibislabs_qa_vault_v1';
const QA_TOKEN_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

function getExpectedPin(): string {
  return process.env.QA_PORTAL_PIN || '0215';
}

function getSigningSecret(): string {
  return (
    process.env.QA_PORTAL_SECRET ||
    `ibislabs-qa-vault-hmac-${getExpectedPin()}-v1`
  );
}

export function verifyQaPin(candidate: string): boolean {
  const expected = Buffer.from(getExpectedPin(), 'utf8');
  const actual = Buffer.from(String(candidate || '').trim(), 'utf8');
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

export function createQaSessionToken(nowMs: number = Date.now()): string {
  const exp = String(nowMs + QA_TOKEN_TTL_MS);
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(`qa-unlocked:${exp}`)
    .digest('hex');
  return `${exp}.${sig}`;
}

export function isValidQaSessionToken(
  token: string | undefined | null,
  nowMs: number = Date.now()
): boolean {
  if (!token || !token.includes('.')) return false;
  const [expStr, providedSig] = token.split('.');
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < nowMs) return false;

  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(`qa-unlocked:${expStr}`)
    .digest('hex');

  const a = Buffer.from(expectedSig, 'utf8');
  const b = Buffer.from(providedSig || '', 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function isQaAuthenticated(cookieStore: ReadonlyRequestCookies): boolean {
  const cookie = cookieStore.get(QA_COOKIE_NAME);
  return isValidQaSessionToken(cookie?.value);
}
