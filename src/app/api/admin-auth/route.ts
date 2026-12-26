import { NextRequest, NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin';

const cookieName = 'portfolio_admin';

export async function GET(request: NextRequest) {
  return NextResponse.json({ authenticated: isAdmin(request) });
}

export async function POST(request: NextRequest) {
  const { password } = await request.json();
  const adminPassword = process.env.ADMIN_PASSWORD;
  const adminSecret = process.env.ADMIN_SECRET;

  if (!adminPassword) {
    return NextResponse.json({ error: 'ADMIN_PASSWORD is not configured.' }, { status: 500 });
  }

  if (!adminSecret?.trim()) {
    return NextResponse.json({ error: 'ADMIN_SECRET is not configured.' }, { status: 500 });
  }

  if (password !== adminPassword) {
    return NextResponse.json({ error: 'Incorrect password.' }, { status: 401 });
  }

  const response = NextResponse.json({ authenticated: true });
  response.cookies.set(cookieName, adminSecret, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.delete(cookieName);
  return response;
}
