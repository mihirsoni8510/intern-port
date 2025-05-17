
"use client";

import React, { useEffect, useState } from "react";
import supabase from "@/lib/supabaseClient";
import useUser from "@/utils/hooks/useUser";
import ProfileDisplay from "./profileDisplay";
import EditProfileForm from "./editProfileData";
import { ProfileData } from "@/utils/type";


interface ProfileCardProps {
  serverProfile?: ProfileData;
  showEditButton?: boolean;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ 
  serverProfile,     
  showEditButton = false 
}) => {
  const { user: authUser, loading: authLoading } = useUser();

  const [profileData, setProfileData] = useState<ProfileData | null>(
    serverProfile || null
  );
  const [loading, setLoading] = useState(!serverProfile);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);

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
          email: profileData.email || (authUser?.email ?? ""),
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
          authUser={authUser ?? { email: "" }}
          onEdit={() => setIsEditing(true)}
          showEditButton={showEditButton} // Pass the showEditButton prop to ProfileDisplay
        />
      )}
    </>
  );
};

export default ProfileCard;