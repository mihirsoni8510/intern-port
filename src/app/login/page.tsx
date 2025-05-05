'use client';

import { useAuth } from '@/components/authProvider';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const user = await login(email, password);
    
    if (user) {
      // ✅ Redirect based on role
      if (user.role === 'admin') {
        router.push('/dashboard/admin');
      } else if (user.role === 'intern') {
        router.push('/dashboard/intern');
      } else {
        router.push('/unauthorized');
      }
    }
  };
 
  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button type="submit">Login</button>
    </form>
  );
}
