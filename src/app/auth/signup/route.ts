import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic'; // This ensures the route doesn't get cached

export async function POST(request: Request) {
  console.log("API route handler called");
  
  try {
    const body = await request.json();
    console.log("Request body:", body);
    
    const { email, password } = body;
    
    if (!email || !password) {
      console.log("Missing email or password");
      return NextResponse.json(
        { message: "Email and password are required" },
        { status: 400 }
      );
    }

    // Validate password
    if (password.length < 6) {
      console.log("Password too short");
      return NextResponse.json(
        { message: "Password must be at least 6 characters long" },
        { status: 400 }
      );
    }

    console.log("Creating Supabase client");
    // Initialize the Supabase client with cookies
    const supabase = createRouteHandlerClient({ cookies });

    try {
      console.log("Attempting signup with Supabase");
      // Attempt to sign up with email and password
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        console.error("Signup error:", error.message);
        return NextResponse.json(
          { message: error.message },
          { status: 400 }
        );
      }

      console.log("Signup successful, user data:", data.user?.id);

      // Check if user was created
      if (!data.user) {
        console.error("No user returned from Supabase");
        return NextResponse.json(
          { message: "Failed to create user" },
          { status: 500 }
        );
      }

      console.log("Creating user record in database");
      // Create a record in the users table with default role
      const { error: insertError } = await supabase
        .from("users")
        .insert([
          {
            id: data.user.id,
            email: data.user.email,
            role: "authenticated", // Default role for new users
          },
        ]);

      if (insertError) {
        console.error("Error creating user record:", insertError);
        // Despite the error, the auth user was created, so we should return success
        // but log the error for debugging
      }

      console.log("User created successfully");
      return NextResponse.json({
        message: "User created successfully",
        userId: data.user.id,
      });
    } catch (err) {
      console.error("Unexpected error during signup:", err);
      return NextResponse.json(
        { message: "An unexpected error occurred during authentication" },
        { status: 500 }
      );
    }
  } catch (parseErr) {
    console.error("Error parsing request body:", parseErr);
    return NextResponse.json(
      { message: "Invalid request format" },
      { status: 400 }
    );
  }
}