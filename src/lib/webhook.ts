import crypto from "crypto";

export function isValidWebhookSignature(payload: string, signature: string | null, secret: string) {
  if (!signature || !secret) return false;

  const expected = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  const normalizedSignature = signature.replace(/^sha256=/, "");
  if (normalizedSignature.length !== expected.length) return false;

  return crypto.timingSafeEqual(
    Buffer.from(expected, "hex"),
    Buffer.from(normalizedSignature, "hex")
  );
}
