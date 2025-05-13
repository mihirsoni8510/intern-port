  // import { User } from "@supabase/supabase-js";
  // import { createClient } from "../auth-helpers/client";
  // import { useEffect, useState } from "react";

  // const client = createClient();

  // interface UserSession {
  //   user: User | null;
  //   loading: boolean;
  //   error: string | null;
  // }

  // const useUser = (): UserSession => {
  //   const [user, setUser] = useState<User | null>(null);
  //   const [loading, setLoading] = useState<boolean>(true);
  //   const [error, setError] = useState<string | null>(null);

  //   useEffect(() => {
  //     const fetchUser = async () => {
  //       try {
  //         const {
  //           data: { session },
  //           error: sessionError,
  //         } = await client.auth.getSession();

  //         if (sessionError) {
  //           setError("Error fetching session:" + sessionError.message);
  //           return;
  //         }

  //         if (!session) {
  //           setError("No active session found.");
  //           setUser(null);
  //           return;
  //         }

  //         const { data: userData, error: userError } = await client.auth.getUser();

  //         if (userError) {
  //           setError("Error fetching user: " + userError.message);
  //           setUser(null);
  //         } else {
  //           setUser(userData.user);
  //         }
  //       } catch (err) {
  //         setError("Unexpected error: " + err);
  //         setUser(null);
  //       } finally {
  //         setLoading(false);
  //       }
  //     };

  //     fetchUser();

  //     // ✅ Listen for auth state changes
  //     const { data: listener } = client.auth.onAuthStateChange((_event, session) => {
  //       if (session?.user) {
  //         setUser(session.user);
  //         setError(null);
  //       } else {
  //         setUser(null);
  //       }
  //     });

  //     return () => {
  //       listener.subscription.unsubscribe();
  //     };
  //   }, []);

  //   return { user, loading, error };
  // };

  // export default useUser;


import { User } from "@supabase/supabase-js";
import { createClient } from "../auth-helpers/client";
import { useEffect, useState } from "react";

const client = createClient();

interface UserSession {
  user: User | null;
  loading: boolean;
  error: string | null;
}

const useUser = (): UserSession => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // ✅ Fetch initial session on mount
    client.auth.getSession().then(({ data: { session }, error: sessionError }) => {
      if (sessionError) {
        setError("Error fetching session: " + sessionError.message);
        setUser(null);
      } else {
        setUser(session?.user ?? null);
        setError(null);
      }
      setLoading(false);
    });

    // ✅ Subscribe to auth changes
    const { data: listener } = client.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setError(null);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  return { user, loading, error };
};

export default useUser;
