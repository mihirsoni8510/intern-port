// middleware.ts
import { createMiddlewareClient } from "@supabase/auth-helpers-nextjs";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const supabase = createMiddlewareClient({ req, res });

  // Refresh session
  const {
    data: { session },
  } = await supabase.auth.getSession();

  // Public routes
  const publicRoutes = ["/signin", "/signup", "/forgot-password"];
  const isPublicRoute = publicRoutes.some(
    (route) =>
      req.nextUrl.pathname === route ||
      req.nextUrl.pathname.startsWith(`${route}/`)
  );

  if (isPublicRoute) {
    return res;
  }

  // If not logged in, redirect to signin
  if (!session) {
    return NextResponse.redirect(new URL("/signin", req.url));
  }

  // Get user
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const metaData = user?.app_metadata.role || "authenticated";

  const pathname = req.nextUrl.pathname;

  // Role-based redirects
  if (pathname === "/dashboard") {
    if (metaData === "admin" || metaData === "super-admin") {
      return NextResponse.redirect(new URL("/dashboard/admin", req.url));
    } else if (metaData === "authenticated") {
      return NextResponse.redirect(new URL("/dashboard/intern", req.url));
    }
  }

  // Admin route protection
  if (pathname.startsWith("/dashboard/admin")) {
    if (metaData !== "admin" && metaData !== "super-admin") {
      return NextResponse.redirect(new URL("/dashboard/intern", req.url));
    }
  }

  // Intern route protection
  if (pathname.startsWith("/dashboard/intern")) {
    if (!["authenticated", "admin", "super-admin"].includes(metaData)) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  return res;
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/intern/:path*",
    "/admin/:path*",
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
