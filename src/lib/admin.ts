import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest } from "next/server";

export function getAdminCookieValue(): string | null {
  const secret = process.env.ADMIN_SECRET?.trim();
  if (secret) return secret;

  const password = process.env.ADMIN_PASSWORD;
  if (!password?.trim()) return null;

  return createHmac("sha256", password).update("portfolio_admin").digest("hex");
}

export function isAdmin(request: NextRequest): boolean {
  const expected = getAdminCookieValue();
  const actual = request.cookies.get("portfolio_admin")?.value;
  if (!expected || !actual) return false;

  const expectedBytes = Buffer.from(expected);
  const actualBytes = Buffer.from(actual);
  return actualBytes.length === expectedBytes.length && timingSafeEqual(actualBytes, expectedBytes);
}
