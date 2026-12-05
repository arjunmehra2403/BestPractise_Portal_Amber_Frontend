import { NextResponse } from 'next/server';
// Sirf ambergroupindia.com ke host par app khulega
export function middleware(req) {
  const host = (req.headers.get('host') || '').split(':')[0];
  const allowed = (process.env.ALLOWED_HOSTS || '').split(',');
  if (process.env.NODE_ENV === 'production' && !allowed.includes(host)) return new NextResponse('Forbidden', { status: 403 });
  return NextResponse.next();
}
export const config = { matcher: '/((?!_next/static|_next/image|favicon.ico).*)' };
