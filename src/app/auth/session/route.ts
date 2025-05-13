// For App Router
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
  try {
    // Check if user has a valid session token
    const sessionCookies = await cookies();
    const sessionToken = sessionCookies.get("session-token")?.value;
    
    if (!sessionToken) {
      // No token found, return no user
      return NextResponse.json({ user: null });
    }
    
    // In a real application, you would validate the token and fetch user data
    // For example:
    // const user = await validateSessionToken(sessionToken);
    
    // For now, we'll return mock data if there's any session token
    return NextResponse.json({
      user: {
        id: "user123",
        email: "user@example.com",
        role: "authenticated"
      }
    });
  } catch (error) {
    console.error("Session error:", error);
    return NextResponse.json({ user: null, error: "Failed to get session" }, { status: 500 });
  }
}
