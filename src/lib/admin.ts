import { NextRequest } from "next/server";

export function isAdmin(request: NextRequest): boolean {
  const secret = process.env.ADMIN_SECRET;
  if (!secret?.trim()) return false;

  return request.cookies.get("portfolio_admin")?.value === secret;
}
