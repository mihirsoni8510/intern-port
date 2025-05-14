// src/app/api/auth/[...nextauth]/route.ts or similar path
import { NextResponse } from "next/server";
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';

export async function GET() {
  try {
   
    const supabase = createRouteHandlerClient({ cookies });
    
 
    const { data: { session }, error } = await supabase.auth.getSession();
    
    if (error) {
      console.error("Session error:", error);
      return NextResponse.json({ user: null, error: error.message }, { status: 401 });
    }
    
    if (!session) {
     
      return NextResponse.json({ user: null });
    }
    
  
    return NextResponse.json({
      user: {
        id: session.user.id,
        email: session.user.email,
        role: session.user.user_metadata?.role || "authenticated"
      }
    });
  } catch (error) {
    console.error("Session handler error:", error);
    return NextResponse.json(
      { user: null, error: "Failed to get session" }, 
      { status: 500 }
    );
  }
}