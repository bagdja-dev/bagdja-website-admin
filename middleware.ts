import { NextRequest, NextResponse } from 'next/server';

import { toStudioPath } from '@/studio/lib/notification-route';

/** URL dashboard lama dialihkan ke halaman Studio yang setara. */
export function middleware(request: NextRequest) {
  const legacyPath = `${request.nextUrl.pathname}${request.nextUrl.search}`;
  const studioPath = toStudioPath(legacyPath);
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL(studioPath, request.url));
  }

  if (request.nextUrl.pathname === '/') {
    const locale = request.cookies.get('bagdja_website_locale')?.value;
    return NextResponse.redirect(new URL(locale === 'en' ? '/en' : '/id', request.url));
  }

  if (request.nextUrl.pathname === '/en' || request.nextUrl.pathname === '/id') {
    const locale = request.nextUrl.pathname.slice(1);
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-bagdja-website-locale', locale);
    const rewrite = NextResponse.rewrite(new URL('/', request.url), {
      request: { headers: requestHeaders },
    });
    rewrite.cookies.set('bagdja_website_locale', locale, {
      path: '/',
      maxAge: 60 * 60 * 24 * 365,
      sameSite: 'lax',
    });
    return rewrite;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/en', '/id', '/dashboard/:path*'],
};
