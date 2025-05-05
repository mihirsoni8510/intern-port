

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  console.log("middlware works")
  const token = request.cookies.get('sb-access-token')?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const payload = JSON.parse(
    Buffer.from(token.split(".")[1], "base64").toString()
  );

  const role = payload.role; 

  const pathname = request.nextUrl.pathname;

  // If user is intern but tries to access /dashboard/admin
  if (pathname.startsWith("/dashboard/admin") && role !== "admin") {
    return NextResponse.redirect(new URL("/unauthorized", request.url));
  }

  // If user is admin but tries to access /dashboard/intern
  if (pathname.startsWith("/dashboard/intern") && role !== "intern") {
    return NextResponse.redirect(new URL("/unauthorized", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/intern/:path*", "/dashboard/admin/:path*"],
};
