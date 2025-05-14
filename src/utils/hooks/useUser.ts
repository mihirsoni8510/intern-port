// import { useEffect, useState } from "react";
// import supabase from "@/lib/supabaseClient";
// import { User } from "@supabase/supabase-js";

// export default function useUser() {
//   const [user, setUser] = useState<User | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<Error | null>(null);

//   useEffect(() => {
//     // Get initial user
//     const getUser = async () => {
//       try {
//         setLoading(true);
//         const {
//           data: { session },
//           error,
//         } = await supabase.auth.getSession();
//         // console.log('Session:', session);

//         if (error) {
//           throw error;
//         }

//         setUser(session?.user || null);
//       } catch (err) {
//         console.error("Error getting user:", err);
//         setError(err instanceof Error ? err : new Error("Failed to get user"));
//       } finally {
//         setLoading(false);
//       }
//     };

//     getUser();

//     // Subscribe to auth changes
//     const { data: authListener } = supabase.auth.onAuthStateChange(
//       (event, session) => {
//         setUser(session?.user || null);
//       }
//     );

//     // Cleanup subscription on unmount
//     return () => {
//       authListener?.subscription.unsubscribe();
//     };
//   }, []);

//   return { user, loading, error };
// }
import { useEffect, useState } from 'react';

type SessionUser = {
  id: string;
  email: string;
  role: string;
};

export default function useUser() {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUserFromSession = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/auth/session');
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || 'Failed to fetch session user');
        }

        setUser(data.user);
       
      } catch (err) {
        console.error('Error fetching session user:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUserFromSession();
  }, []);

  return { user, loading, error };
}
