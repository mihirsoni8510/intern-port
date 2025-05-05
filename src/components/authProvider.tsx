'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import supabase from '@/lib/supabaseClient';

type User = {
  id: string;
  email: string;
  role: 'admin' | 'intern';
};

type AuthContextType = {
  user: User | null;
  login: (email: string, password: string) => Promise<User | null>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  
  const login = async (email: string, password: string) => {
   
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error('Login failed:', error.message);
      alert(error.message);
      return null;
    }

    const userData = data.user;
    if (!userData) {
      console.error('No user data found');
      return null;
    }

    // 2) Fetch role from 'users' table using user id
    const { data: userRows, error: userError } = await supabase
      .from('users')
      .select('role')
      .eq('id', userData.id)
      .single();

    if (userError || !userRows) {
      console.error('Failed to fetch user role:', userError?.message);
      alert('Failed to fetch user role');
      return null;
    }

    const role = userRows.role as 'admin' | 'intern';

    const userWithRole: User = {
      id: userData.id,
      email: userData.email!,
      role,
    };

    // 3) Save user to context state
    setUser(userWithRole);

    return userWithRole;
  };

  // ✅ Logout function
  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
