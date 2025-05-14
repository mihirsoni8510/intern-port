"use server";

import { createServerActionClient } from "@supabase/auth-helpers-nextjs";
import { cookies as getCookies } from "next/headers";
import { redirect } from "next/navigation";

export async function signin(prevState: any, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  
  if (!email || !password) {
    return { message: "All fields are required." };
  }
  
  const cookieStore = getCookies();
  const supabase = createServerActionClient({ cookies: () => cookieStore });

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  // console.log('data', data)
  if (error) {
    console.error("Login failed:", error.message);
    return { message: error.message };
  }

  const userRole = data?.user?.role;
  // console.log('userRole', userRole)

  if (!userRole) {
    // console.warn("User role not found in metadata. Redirecting to default dashboard.");
    redirect("/dashboard");
  }

  if (userRole === "admin") {
    redirect("/dashboard/admin");
  } else if (userRole === "authenticated") {
    redirect("/dashboard/intern");
  } else {
    redirect("/dashboard");
  }
}
