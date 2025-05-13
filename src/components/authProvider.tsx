// "use client";

// import { createContext, useContext, useEffect, useState } from "react";
// import supabase from "@/lib/supabaseClient";

// type User = {
//   id: string;
//   email: string;
//   role: "admin" | "intern";
// };

// type AuthContextType = {
//   user: User | null;
//   login: (email: string, password: string) => Promise<User | null>;
//   logout: () => Promise<void>;
// };

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
//   const [user, setUser] = useState<User | null>(null);

//   const login = async (email: string, password: string) => {
//     const { data, error } = await supabase.auth.signInWithPassword({
//       email,
//       password,
//     });

//     if (error) {
//       console.error("Login failed:", error.message);
//       alert(error.message);
//       return null;
//     }

//     const userData = data.user;
//     if (!userData) {
//       console.error("No user data found");
//       return null;
//     }

//     // Fetch role from 'users' table using user id
//     const { data: userRows, error: userError } = await supabase
//       .from("users")
//       .select("role")
//       .eq("id", userData.id)
//       .single();

//     if (userError || !userRows) {
//       console.error("Failed to fetch user role:", userError?.message);
//       alert("Failed to fetch user role");
//       return null;
//     }

//     const role = userRows.role as "admin" | "intern";

//     const userWithRole: User = {
//       id: userData.id,
//       email: userData.email!,
//       role,
//     };

//     //  Save user to context state
//     setUser(userWithRole);

//     return userWithRole;
//   };

//   const logout = async () => {
//     await supabase.auth.signOut();
//     setUser(null);
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error("useAuth must be used within an AuthProvider");
//   }
//   return context;
// };

"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type User = {
  id: string;
  email: string;
  role: "admin" | "authenticated" | "super-admin";
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  signin: (email: string, password: string) => Promise<User>;
  logout: () => Promise<void>;
};

// Create context with proper default value
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Check if user is logged in on page load
  useEffect(() => {
    const checkSession = async () => {
      try {
        const response = await fetch("/api/auth/session");
        
        if (!response.ok) {
          setUser(null);
          return;
        }
        
        const data = await response.json();
        
        if (data.user) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Error checking session:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  const signin = async (email: string, password: string): Promise<User> => {
    try {
      const response = await fetch("/api/auth/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Login failed");
      }

      const data = await response.json();
      
      if (!data.user) {
        throw new Error("No user data returned");
      }

      setUser(data.user);
      return data.user;
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
      });
      
      setUser(null);
      router.push("/signin");
    } catch (error) {
      console.error("Logout error:", error);
      throw error;
    }
  };

  const value = {
    user,
    loading,
    signin,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  
  return context;
};