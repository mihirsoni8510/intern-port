
"use server";

import { redirect } from "next/navigation";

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

  // Replace this with actual signup logic (e.g., Supabase, Prisma, etc.)
  console.log("User registered:", { email });

  // On success, redirect to sign-in
  redirect("/signin");
}
