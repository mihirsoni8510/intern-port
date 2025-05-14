"use client";

import React, { useEffect, useState } from "react";
import supabase from "@/lib/supabaseClient";
import useUser from "@/utils/hooks/useUser";
import ProfileDisplay from "./profileDisplay";
import EditProfileForm from "./editProfileData";
import { ProfileData } from "../type";

interface ProfileCardProps {
  serverProfile?: ProfileData;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ serverProfile }) => {
  const { user: authUser, loading: authLoading } = useUser();

  const [profileData, setProfileData] = useState<ProfileData | null>(
    serverProfile || null
  );
  const [loading, setLoading] = useState(!serverProfile);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // useEffect(() => {
  //   // If serverProfile is available, use it
  //   if (serverProfile) {
  //     setProfileData(serverProfile);
  //     setLoading(false);
  //     return;
  //   }

  //   // Wait for auth to load
  //   if (authLoading || !authUser) return;

  //   // async function fetchUserProfile() {
  //   //   try {
  //   //     setLoading(true);
  //   //     const { data, error } = await supabase
  //   //       .from("profiles")
  //   //       .select("*")
  //   //       .eq("id", authUser.id)
  //   //       .single();

  //   //     if (error) throw error;

  //   //     setProfileData({
  //   //       ...data,
  //   //       email: data.email || authUser.email, // fallback to auth email
  //   //     });
  //   //     setError(null);
  //   //   } catch (err: any) {
  //   //     console.error("Failed to load profile:", err.message);
  //   //     setError("Failed to load profile.");
  //   //   } finally {
  //   //     setLoading(false);
  //   //   }
  //   // }

  //   // fetchUserProfile();
  // }, [authUser, authLoading, serverProfile]);

  const handleSaveProfile = async (updatedData: ProfileData) => {
    try {
      const dataToUpdate = {
        ...updatedData,
      };

      const { error } = await supabase
        .from("profiles")
        .update(dataToUpdate)
        .eq("id", authUser?.id);

      if (error) throw error;

      setProfileData(dataToUpdate);
      setIsEditing(false);
    } catch (err: any) {
      throw err;
    }
  };

  if (isEditing && profileData) {
    return (
      <EditProfileForm
        profileData={{
          ...profileData,
          email: profileData.email || authUser.email || "",
        }}
        onSubmit={handleSaveProfile}
        onCancel={() => setIsEditing(false)}
      />
    );
  }

  return (
    <>
      {profileData && (
        <ProfileDisplay
          serverProfile={profileData}
          // serverProfile={serverProfile}
          authUser={authUser}
          onEdit={() => setIsEditing(true)}
        />
      )}
    </>
  );
};

export default ProfileCard;
