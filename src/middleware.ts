// middleware.ts
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const supabase = createMiddlewareClient({ req, res });

  // Refresh session
  const { data: { session } } = await supabase.auth.getSession();

  // Define public routes
  const publicRoutes = ['/signin', '/signup', '/forgot-password'];
  const isPublicRoute = publicRoutes.some(route =>
    req.nextUrl.pathname === route || req.nextUrl.pathname.startsWith(`${route}/`)
  );

  // Allow access to public routes
  if (isPublicRoute) {
    return res;
  }

  // If no session and accessing a protected route, redirect to signin
  if (!session) {
    const redirectUrl = new URL('/signin', req.url);
    return NextResponse.redirect(redirectUrl);
  }

  // Fetch user to check roles
  const { data: { user } } = await supabase.auth.getUser();

  // If user metadata or role is missing, redirect to general dashboard
  const role = user?.user_metadata?.role || 'authenticated'; // fallback to default

  const pathname = req.nextUrl.pathname;

  // Admin route protection
  if (pathname.startsWith('/dashboard/admin')) {
    if (role !== 'admin' && role !== 'super-admin') {
      if (role === 'authenticated') {
        return NextResponse.redirect(new URL('/dashboard/intern', req.url));
      } else {
        return NextResponse.redirect(new URL('/dashboard', req.url));
      }
    }
  }

  // Intern route protection
  if (pathname.startsWith('/dashboard/intern')) {
    if (!['authenticated', 'admin', 'super-admin'].includes(role)) {
      return NextResponse.redirect(new URL('/dashboard', req.url));
    }
  }

  return res;
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/intern/:path*',
    '/admin/:path*',
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
