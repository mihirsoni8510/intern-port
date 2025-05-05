'use client';

import { useState } from 'react';
import supabase from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'intern' | 'admin'>('intern');

  const router = useRouter();
  const handleSignup = async () => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
  
    if (error) {
      console.error('Signup Error:', error);
      alert(error.message);
      return;
    }
  
    const userId = data.user?.id;
  
    if (!userId) {
      alert('Signup failed. No user ID found.');
      return;
    }
  
   
    const { error: usersError } = await supabase.from('users').insert([
      {
        id: userId,  
        email,
        role,
      },
    ]);
  
    if (usersError) {
      console.error('Users insert error:', usersError);
      alert('Error inserting user. Check console.');
      return;
    }
  
    alert('Signup successful!');
    router.push('/login');
  };
  

  return (
    <div>
      <h2>Signup</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

     

      <button onClick={handleSignup}>Sign Up</button>
    </div>
  );
}
