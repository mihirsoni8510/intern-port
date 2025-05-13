// app/login/api/route.ts
import { NextResponse } from "next/server";
import { createServerActionClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  const formData = await request.formData();
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const supabase = createServerActionClient({ cookies });

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.error("Login failed:", error.message);
    return NextResponse.redirect("/signin?error=InvalidCredentials", { status: 302 });
  }

  const userRole = data.user?.role;

  // Redirect based on role
  if (userRole === "admin") {
    return NextResponse.redirect("/dashboard/admin", { status: 302 });
  } else if (userRole === "authenticated") {
    return NextResponse.redirect("/dashboard/intern", { status: 302 });
  } else {
    return NextResponse.redirect("/dashboard", { status: 302 });
  }
}
