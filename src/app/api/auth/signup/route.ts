import { NextResponse } from 'next/server';
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import type { Database } from '@/lib/database.types';

export async function POST(request: Request) {
  const formData = await request.formData();
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const confirmPassword = formData.get('confirmPassword') as string;

  if (!email || !password || !confirmPassword) {
    return NextResponse.json({ message: 'All fields are required' }, { status: 400 });
  }

  if (password.length < 6) {
    return NextResponse.json({ message: 'Password must be at least 6 characters long' }, { status: 400 });
  }

  if (password !== confirmPassword) {
    return NextResponse.json({ message: 'Passwords do not match' }, { status: 400 });
  }

  const supabase = createRouteHandlerClient<Database>({ cookies });

  // Sign up the user
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    // options: {
    //   emailRedirectTo: `${request.headers.get('origin')}/auth/callback` // Make sure this route exists and matches Supabase's redirect
    // }
  });

  if (error) {
    console.error('SignUp Error:', error.message);
    return NextResponse.json({ message: error.message }, { status: 400 });
  }

  const userId = data.user?.id;

  if (!userId) {
    return NextResponse.json({ message: 'User ID not found after signup' }, { status: 400 });
  }

  // Insert user data into the 'users' table
  const { error: insertError } = await supabase
    .from('users')
    .insert([
      {
        id: userId,
        email,
        role: 'authenticated', // or 'user' depending on your role structure
        created_at: new Date().toISOString(),
      },
    ]);

  if (insertError) {
    console.error('Insert User Error:', insertError.message);
    return NextResponse.json({ message: insertError.message }, { status: 400 });
  }

  console.log('User registered, confirmation email should be sent');

  return NextResponse.redirect(new URL('/signin?signup=success'), 302);

}
