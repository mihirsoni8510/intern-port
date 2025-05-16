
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
