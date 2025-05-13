// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";

// import { createMiddlewareClient } from "@supabase/auth-helpers-nextjs";

// export async function middleware(request: NextRequest) {
//   const response = NextResponse.next();

//   const supabase = createMiddlewareClient({ req: request, res: response });

//   const {
//     data: { user },
//     error: userError,
//   } = await supabase.auth.getUser();

//   const pathname = request.nextUrl.pathname;
  
//   if (pathname === "/signup") {
//     return response;
//   }

//   if (userError || !user) {
//     return NextResponse.redirect(new URL("/login", request.url));
//   }

//   const protectedRoutes = ["/dashboard/admin", "/dashboard/intern"];

//   if (protectedRoutes.some((route) => pathname.startsWith(route))) {
//     const userRole = user?.role || null;

//     if (!userRole) {
//       return NextResponse.redirect(new URL("/login", request.url));
//     }

//     if (userRole === "super-admin") {
//       return response;
//     }

//     if (userRole === "admin") {
//       if (pathname.startsWith("/dashboard/admin")) {
//         return response;
//       } else {
      
//         return NextResponse.redirect(new URL("/dashboard/admin", request.url));
//       }
//     } else if (userRole === "authenticated") {
//       if (pathname.startsWith("/dashboard/intern")) {
//         return response;
//       } else {
//         return NextResponse.redirect(new URL("/dashboard/intern", request.url));
//       }
//     } else {
//       return NextResponse.redirect(new URL("/dashboard", request.url));
//     }

//   }

//   return response;
// }

// export const config = {
//   matcher: ["/dashboard/intern/:path*", "/dashboard/admin/:path*"],
// };


import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createMiddlewareClient } from "@supabase/auth-helpers-nextjs";

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const supabase = createMiddlewareClient({ req: request, res: response });

  // Refresh session if possible
  const { data: { session } } = await supabase.auth.getSession();
  
  // Public routes that don't require authentication
  const publicRoutes = ["/signin", "/signup", "/forgot-password"];
  const isPublicRoute = publicRoutes.some(route => 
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
  const { data: userData, error } = await supabase
    .from("users")
    .select("role")
    .eq("id", session.user.id)
    .single();

  if (error || !userData) {
    console.error("Error fetching user role:", error?.message);
    // If we can't determine the role, redirect to login
    const redirectUrl = new URL("/signin", request.url);
    return NextResponse.redirect(redirectUrl);
  }

  const userRole = userData.role;
  const pathname = request.nextUrl.pathname;

  // Admin routes protection
  if (pathname.startsWith("/dashboard/admin")) {
    if (userRole !== "admin" && userRole !== "super-admin") {
      // If not admin, redirect to appropriate dashboard
      if (userRole === "authenticated") {
        return NextResponse.redirect(new URL("/dashboard/intern", request.url));
      } else {
        return NextResponse.redirect(new URL("/dashboard", request.url));
      }
    }
  }

  // Intern routes protection
  if (pathname.startsWith("/dashboard/intern")) {
    if (userRole !== "authenticated" && userRole !== "admin" && userRole !== "super-admin") {
      // If not intern or higher, redirect to general dashboard
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }

  return response;
}

export const config = {
  matcher: [
    // Match all routes except static files, api routes, and _next
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};