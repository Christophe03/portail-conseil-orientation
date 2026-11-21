import { NextResponse, type NextRequest } from 'next/server';

// Every directory slug is generated in lowercase. Users often type or share
// "/universites/series/TSE": send them to the canonical lowercase URL instead
// of a "Série introuvable" page.
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const lower = pathname.toLowerCase();

  if (pathname !== lower) {
    const url = request.nextUrl.clone();
    url.pathname = lower;
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/universites/:path*',
};
