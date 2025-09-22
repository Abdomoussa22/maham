import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Routes that should redirect to auth microservice
  const authRoutes = ['/login', '/signup', '/forgot-password', '/register'];
  const isAuthRoute = authRoutes.some(route => pathname.startsWith(route));

  // If it's an auth route, redirect to auth microservice
  if (isAuthRoute) {
    const authOrigin = process.env.NEXT_PUBLIC_AUTH_ORIGIN ?? 'http://127.0.0.1:3010';
    const authUrl = new URL(pathname, authOrigin);
    // Preserve query parameters
    authUrl.search = request.nextUrl.search;
    // Add service context
    authUrl.searchParams.set('fromService', 'admin-panel');
    return NextResponse.redirect(authUrl);
  }

  // API routes and static files should pass through
  if (pathname.startsWith('/api') || pathname.startsWith('/_next') || pathname.startsWith('/favicon')) {
    return NextResponse.next();
  }

  // Check for token in cookies (we'll set this from localStorage via client-side)
  const token = request.cookies.get('auth-token')?.value;

  // If no token and trying to access protected route, redirect to auth microservice login
  if (!token && pathname !== '/login') {
    const authOrigin = process.env.NEXT_PUBLIC_AUTH_ORIGIN ?? 'http://127.0.0.1:3010';
    const loginUrl = new URL('/login', authOrigin);
    // Add return URL parameter to redirect back after login
    loginUrl.searchParams.set('returnUrl', request.url);
    loginUrl.searchParams.set('fromService', 'admin-panel');
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};