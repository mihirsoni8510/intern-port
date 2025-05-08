import supabase from "@/lib/supabaseClient";
import useUser from "@/utils/hooks/useUser";

import React, { useEffect, useState } from "react";

const ProfileCard = () => {
  const { user: authUser, loading: authLoading, error: authError } = useUser();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchUserProfile() {
      if (!authUser) {
        console.log("No authenticated user found");
        return;
      }

      try {
        console.log("Fetching profile for user ID:", authUser.id);

        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", authUser.id)
          .single();

        if (error) {
          console.error("Supabase error:", error);
          throw error;
        }

        setProfileData(data);
      } catch (err) {
        console.error("Error fetching user profile:", err);
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    }

    if (!authLoading) {
      fetchUserProfile();
    }
  }, [authUser, authLoading]);

  return <p>ProfileData</p>;
};

export default ProfileCard;
