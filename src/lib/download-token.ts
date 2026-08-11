import { createHmac, timingSafeEqual } from "node:crypto";

const SECRET = process.env.DOWNLOAD_URL_SECRET ?? "dev-only-insecure-secret-change-me";
const TTL_MS = 10 * 60 * 1000; // 10 minutes

function sign(payload: string) {
  return createHmac("sha256", SECRET).update(payload).digest("base64url");
}

export function createDownloadToken(entitlementId: string): string {
  const exp = Date.now() + TTL_MS;
  const payloadEncoded = Buffer.from(`${entitlementId}.${exp}`).toString("base64url");
  const signature = sign(payloadEncoded);
  return `${payloadEncoded}.${signature}`;
}

export function verifyDownloadToken(token: string): { entitlementId: string } | null {
  const [payloadEncoded, signature] = token.split(".");
  if (!payloadEncoded || !signature) return null;

  const expected = sign(payloadEncoded);
  const signatureBuf = Buffer.from(signature);
  const expectedBuf = Buffer.from(expected);
  if (signatureBuf.length !== expectedBuf.length || !timingSafeEqual(signatureBuf, expectedBuf)) {
    return null;
  }

  const [entitlementId, expStr] = Buffer.from(payloadEncoded, "base64url").toString("utf-8").split(".");
  const exp = Number(expStr);
  if (!entitlementId || Number.isNaN(exp) || Date.now() > exp) return null;

  return { entitlementId };
}
