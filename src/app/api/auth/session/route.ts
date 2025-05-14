import { NextResponse } from "next/server";
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';

export async function GET() {
  try {
    const supabase = createServerComponentClient({ cookies });

    const { data: { session }, error } = await supabase.auth.getSession();
    
    if (error) {
      return NextResponse.json({ user: null, error: error.message }, { status: 401 });
    }

    if (!session) {
      return NextResponse.json({ user: null });
    }

    return NextResponse.json({
      user: {
        id: session.user.id,
        email: session.user.email,
        role: session.user?.role || "authenticated"
      }
    });
    
  } catch (error) {
    return NextResponse.json(
      { user: null, error: "Failed to get session" },
      { status: 500 }
    );
  }
}
