import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createMiddlewareClient } from "@supabase/auth-helpers-nextjs";

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const supabase = createMiddlewareClient({ req: request, res: response });

  // Refresh session if possible
  const {
    data: { session },
  } = await supabase.auth.getSession();

  // Public routes that don't require authentication
  const publicRoutes = ["/signin", "/signup", "/forgot-password"];
  const isPublicRoute = publicRoutes.some(
    (route) =>
      request.nextUrl.pathname === route ||
      request.nextUrl.pathname.startsWith(`${route}/`)
  );

  // If accessing a public route, allow access
  if (isPublicRoute) {
    return response;
  }

  // If no session, redirect to login
  if (!session) {
    const redirectUrl = new URL("/signin", request.url);
    return NextResponse.redirect(redirectUrl);
  }

  // Fetch user data to get role
  // const { data: userData, error } = await supabase
  //   .from("users")
  //   .select("role")
  //   .eq("id", session.user.id)
  //   .single();

    
  const { data:user  } = await supabase.auth.getUser()
  console.log(user)

  // const userRole = user.role;
  // const pathname = request.nextUrl.pathname;

  // // Admin routes protection
  // if (pathname.startsWith("/dashboard/admin")) {
  //   if (userRole !== "admin" && userRole !== "super-admin") {
  //     // If not admin, redirect to appropriate dashboard
  //     if (userRole === "authenticated") {
  //       return NextResponse.redirect(new URL("/dashboard/intern", request.url));
  //     } else {
  //       return NextResponse.redirect(new URL("/dashboard", request.url));
  //     }
  //   }
  // }

  // // Intern routes protection
  // if (pathname.startsWith("/dashboard/intern")) {
  //   if (
  //     userRole !== "authenticated" &&
  //     userRole !== "admin" &&
  //     userRole !== "super-admin"
  //   ) {
  //     // If not intern or higher, redirect to general dashboard
  //     return NextResponse.redirect(new URL("/dashboard", request.url));
  //   }
  // }

  return response;
}

export const config = {
  matcher: [
    // Match all routes except static files, api routes, and _next
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
