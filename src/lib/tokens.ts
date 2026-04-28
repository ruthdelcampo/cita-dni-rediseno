import { createHmac, randomBytes } from "node:crypto";

// Demo-only secret. In production this would live in env var + KMS.
const SECRET = process.env.CITA_SIGNING_SECRET ?? "demo-secret-not-for-prod";

function base64url(buf: Buffer | string) {
  return Buffer.from(buf)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function sign(payload: string) {
  return base64url(createHmac("sha256", SECRET).update(payload).digest());
}

export type CancelToken = {
  /** Localizador de la cita */
  loc: string;
  /** Issued at (ms) */
  iat: number;
  /** Expires at (ms) */
  exp: number;
  /** Random nonce — would be invalidated after one use in real prod */
  jti: string;
};

export function makeCancelToken(loc: string, ttlMs = 60 * 60 * 1000) {
  const tok: CancelToken = {
    loc,
    iat: Date.now(),
    exp: Date.now() + ttlMs,
    jti: randomBytes(8).toString("hex"),
  };
  const body = base64url(JSON.stringify(tok));
  const sig = sign(body);
  return `${body}.${sig}`;
}

export function verifyCancelToken(token: string): CancelToken | null {
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  if (sign(body) !== sig) return null;
  try {
    const payload = JSON.parse(
      Buffer.from(body.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString(),
    ) as CancelToken;
    if (payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}
