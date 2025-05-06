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
        return NextResponse.redirect(new URL("/dashboard/admin", request.url));
      }
    }

    if (userRole === "authenticated") {
      if (pathname.startsWith("/dashboard/intern")) {
        return response;
      } else {
        return NextResponse.redirect(new URL("/dashboard/intern", request.url));
      }
    }

    return NextResponse.redirect(new URL("/login", request.url));
  }

  return response;
}

export const config = {
  matcher: ["/dashboard/intern/:path*", "/dashboard/admin/:path*"],
};

// import { type NextRequest } from "next/server";
// import { NextResponse } from "next/server";
// import { createClient } from "@/utils/auth-helpers/server";

// export async function middleware(request: NextRequest) {
//   const supabase = await createClient();

//   const { data: user, error: userError } = await supabase.auth.getUser();

//   if (userError || !user) {
//     const pathname = request.nextUrl.pathname;

//     if (pathname === "/sign-up") {
//       return NextResponse.next();
//     } else {
//       return NextResponse.redirect(new URL("/login", request.url));
//     }
//   }

//   const protectedRoutes = [ "/admin","intern"];
//   const pathname = request.nextUrl.pathname;

//   if (protectedRoutes.some(route => pathname.startsWith(route))) {
//     const { data: currentUserData, error: currentUserError } = await supabase.auth.getUser();

//     const userRole = currentUserData?.user?.app_metadata.role || null;

//     if (currentUserError) {
//       return NextResponse.redirect(new URL("/login", request.url));
//     }

//     if (userRole === "super-admin") {
//       return NextResponse.next();
//     }

//     if (userRole === "admin") {
//       if (pathname.startsWith("/admin")) {
//         return NextResponse.next();
//       } else {
//         return NextResponse.redirect(new URL("/dashboard/admin", request.url));
//       }
//     }

//     if (userRole === "intern") {
//       if (pathname.startsWith("/intern")) {
//         return NextResponse.next();
//       } else {
//         return NextResponse.redirect(new URL("/dashboard/intern", request.url));
//       }
//     }

//     // If the user's role is not recognized, redirect to sign-in
//     return NextResponse.redirect(new URL("/login", request.url));
//   }

//   // If the route is not protected, allow it to proceed
//   return NextResponse.next();
// }

// export const config = {
//   matcher: ["/dashboard/intern/:path*", "/dashboard/admin/:path*"],
// };
