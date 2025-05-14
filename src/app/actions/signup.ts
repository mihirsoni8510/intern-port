// app/signup/actions.ts
"use server";

import { redirect } from "next/navigation";
import { createServerActionClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import type { Database } from "@/lib/database.types";

export async function signup(prevState: any, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  if (!email || !password || !confirmPassword) {
    return { message: "All fields are required." };
  }

  if (password !== confirmPassword) {
    return { message: "Passwords do not match." };
  }

  if (password.length < 6) {
    return { message: "Password must be at least 6 characters." };
  }

  const supabase = createServerActionClient<Database>({ cookies });

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`, // Make sure this route exists in your app and Supabase
    },
  });

  if (error) {
    console.error("Supabase SignUp Error:", error.message);
    return { message: error.message };
  }

  const userId = data.user?.id;

  if (!userId) {
    return { message: "User ID not found after signup." };
  }

  // Optional: insert into custom `users` table
  const { error: insertError } = await supabase
    .from("users")
    .insert([
      {
        id: userId,
        email,
        role: "authenticated",
        created_at: new Date().toISOString(),
      },
    ]);

  if (insertError) {
    // console.error("Insert Error:", insertError.message);
    return { message: insertError.message };
  }

  // Redirect to sign-in page
  redirect("/signin?signup=success");
}
