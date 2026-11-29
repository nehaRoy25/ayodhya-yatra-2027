import { createHmac, timingSafeEqual } from "crypto";
import { NextRequest } from "next/server";

export const ADMIN_COOKIE_NAME = "yatra_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

export function getAdminCredentials(): { emails: string[]; email: string; password: string } {
  const rawEmails = (
    process.env.YATRA_ADMIN_EMAIL || "admin@mayapurinstitute.org"
  )
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  const emails = rawEmails.length > 0 ? rawEmails : ["admin@mayapurinstitute.org"];
  const password = (
    process.env.YATRA_ADMIN_PASSWORD ||
    process.env.YATRA_ADMIN_PASSCODE ||
    "mayapur2027"
  ).trim();
  return { emails, email: emails[0], password };
}

function getSessionSecret(): string {
  const { password } = getAdminCredentials();
  return (
    process.env.YATRA_SESSION_SECRET?.trim() ||
    `mi-yatra-session-${password}-key`
  );
}

function signPayload(payloadB64: string): string {
  return createHmac("sha256", getSessionSecret())
    .update(payloadB64)
    .digest("base64url");
}

export function createAdminSessionToken(email: string): string {
  const payload = JSON.stringify({
    email,
    exp: Date.now() + SESSION_TTL_MS,
  });
  const payloadB64 = Buffer.from(payload, "utf8").toString("base64url");
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifyAdminSessionToken(token?: string | null): {
  valid: boolean;
  email?: string;
} {
  if (!token || !token.includes(".")) return { valid: false };
  const [payloadB64, sig] = token.split(".", 2);
  if (!payloadB64 || !sig) return { valid: false };

  const expectedSig = signPayload(payloadB64);
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (
    sigBuf.length !== expectedBuf.length ||
    !timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return { valid: false };
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as { email?: string; exp?: number };
    if (!parsed.exp || Date.now() > parsed.exp) {
      return { valid: false };
    }
    return { valid: true, email: parsed.email };
  } catch {
    return { valid: false };
  }
}

export function isAdminRequestAuthorized(req: NextRequest): boolean {
  const cookieToken = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (verifyAdminSessionToken(cookieToken).valid) {
    return true;
  }

  const { password } = getAdminCredentials();
  const headerPass =
    req.headers.get("x-admin-passcode")?.trim() ||
    req.headers.get("authorization")?.replace(/^Bearer\s+/i, "").trim();
  return Boolean(headerPass && headerPass === password);
}
