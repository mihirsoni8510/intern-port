import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';

export async function POST(request: Request) {
  const supabase = createRouteHandlerClient({ cookies });
  const { access_token, refresh_token } = await request.json();

  // Set the session in Supabase using the tokens
  await supabase.auth.setSession({
    access_token,
    refresh_token,
  });

  return new Response('Session set', { status: 200 });
}
