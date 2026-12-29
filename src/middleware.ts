import { NextRequest, NextResponse } from 'next/server';

/**
 * Normalizes uppercase/mixed-case public page paths (e.g. /ASSESSMENT -> /assessment)
 * while preserving API routes, Next.js internals, and static assets.
 */
export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/.well-known') ||
    /\.[a-zA-Z0-9]+$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  const lowerPathname = pathname.toLowerCase();
  if (pathname !== lowerPathname) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = lowerPathname;
    redirectUrl.search = search;
    return NextResponse.redirect(redirectUrl, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
