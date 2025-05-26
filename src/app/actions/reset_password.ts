"use server";

import { createServerActionClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export async function resetPassword(prevState: any, formData: FormData) {
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  if (!password || !confirmPassword) {
    return { message: "All fields are required.", success: false };
  }

  if (password.length < 6) {
    return { message: "Password must be at least 6 characters long.", success: false };
  }

  if (password !== confirmPassword) {
    return { message: "Passwords do not match.", success: false };
  }

  try {
    // Create the Supabase client using cookies directly
    const supabase = createServerActionClient({ cookies });

    const { error } = await supabase.auth.updateUser({
      password: password
    });

    if (error) {
      console.error("Password update failed:", error.message);
      return { message: error.message, success: false };
    }

    return { 
      message: "Password updated successfully!", 
      success: true 
    };
  } catch (error) {
    console.error("Unexpected error:", error);
    return { 
      message: "An unexpected error occurred. Please try again.", 
      success: false 
    };
  }
}