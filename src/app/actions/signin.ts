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

  // ✅ Wrap cookies in a callback
  // const cookieStore =(await cookies()).toString();
  const supabase = await createServerActionClient({ cookies });

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.error("Login failed:", error.message);
    return { message: error.message };
  }

  const userRole = data?.user?.role;

  if (!userRole) {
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
