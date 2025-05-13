"use server";

import { createServerActionClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function signin(prevState: any, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { message: "All fields are required." };
  }

  const supabase = createServerActionClient({ cookies: () => cookies() });

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    console.error("Login failed:", error.message);
    return { message: error.message };
  }

  const userRole = data.user?.user_metadata?.role;

  if (!userRole) {
    console.warn("User role not found in metadata. Redirecting to default dashboard.");
    redirect("/dashboard");
  }

  if (userRole === "admin") {
    redirect("/dashboard/admin");
  } else if (userRole === "intern") {
    redirect("/dashboard/intern");
  } else {
    redirect("/dashboard");
  }
}
