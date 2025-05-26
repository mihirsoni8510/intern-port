"use server";

import { createServerActionClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export async function forgotPassword(prevState: any, formData: FormData) {
  const email = formData.get("email") as string;

  if (!email) {
    return { message: "Email address is required.", success: false };
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { message: "Please enter a valid email address.", success: false };
  }

  try {
    // Create the Supabase client using cookies directly
    const supabase = createServerActionClient({ cookies });

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/reset-password`,
    });

    if (error) {
      console.error("Password reset failed:", error.message);
      return { message: error.message, success: false };
    }

    return { 
      message: "Password reset email sent successfully!", 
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