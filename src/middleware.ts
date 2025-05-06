import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { createMiddlewareClient } from "@supabase/auth-helpers-nextjs";

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();

  const supabase = createMiddlewareClient({ req: request, res: response });

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;

  if (pathname === "/signup") {
    return response;
  }

  if (userError || !user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const protectedRoutes = ["/dashboard/admin", "/dashboard/intern"];

  if (protectedRoutes.some((route) => pathname.startsWith(route))) {
    const userRole = user?.role || null;

    if (!userRole) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    if (userRole === "super-admin") {
      return response;
    }

    if (userRole === "admin") {
      if (pathname.startsWith("/dashboard/admin")) {
        return response;
      } else {
        console.log("admin in middlewarre")
        return NextResponse.redirect(new URL("/dashboard/admin", request.url));
      }
    } else if (userRole === "authenticated") {
      if (pathname.startsWith("/dashboard/intern")) {
        return response;
      } else {
        return NextResponse.redirect(new URL("/dashboard/intern", request.url));
      }
    } else {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }

  }

  return response;
}

export const config = {
  matcher: ["/dashboard/intern/:path*", "/dashboard/admin/:path*"],
};
