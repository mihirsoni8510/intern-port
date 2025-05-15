import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get: (name) => {
          const cookie = cookieStore.get(name);
          return cookie?.value;
        },
        set: (name, value, options) => {
          // This is ignored in RSCs but needed for the type
          cookieStore.set(name, value, options);
        },
        remove: (name, options) => {
          // This is ignored in RSCs but needed for the type
          cookieStore.set(name, '', { ...options, maxAge: 0 });
        },
      },
    }
  );
}