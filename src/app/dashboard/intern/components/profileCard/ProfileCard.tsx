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
  
  const [profileData, setProfileData] = useState<ProfileData | null>(serverProfile || null);
  const [loading, setLoading] = useState(!serverProfile); // Only set to loading if no server profile
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
  
    if (serverProfile) {
      setProfileData(serverProfile);
      setLoading(false);
      return;
    }
    console.log('data', setProfileData)
 setProfileData   // Only fetch from client if we don't have server data
    // if (!authUser || authLoading) return;
    
    // async function fetchUserProfile() {
    //   try {
    //     setLoading(true);
    //     const { data, error } = await supabase
    //       .from("profiles")
    //       .select("*")
    //       .eq("id", authUser?.id)
    //       .single();
        
    //     console.log('data', data);
        
    //     if (error) throw error;
        
    //     // Ensure email is set from authUser if not present in profile data
    //     const profileWithEmail = {
    //       ...data,
    //       // email: data.email || authUser?.email,
    //     };
        
    //     setProfileData(profileWithEmail);
    //     setError(null); // clear any previous error
    //   } catch (err) {
    //     setError(error);
    //   } finally {
    //     setLoading(false);
    //   }
    // }
    
    // fetchUserProfile();
  }, [authUser, authLoading, serverProfile]);
console.log(authUser,'data')
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">Loading...</div>
    );
  }

  const handleSaveProfile = async (updatedData: ProfileData) => {
    try {
      // Ensure the email is included in the update
      const dataToUpdate = {
        ...updatedData,
        // email: updatedData.email || (authUser?.email),
      };
      
      const { data, error } = await supabase
        .from("profiles")
        .update(dataToUpdate)
        .eq("id", authUser?.id);

      if (error) throw error;

      setProfileData(dataToUpdate);
      setIsEditing(false);
    } catch (err) {
    
      throw err; // Re-throw to be caught by the form's error handler
    }
  };

  if (!authUser) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <div className="bg-yellow-50 p-4 rounded-md">
          <p className="text-yellow-700">Please log in to view your profile.</p>
        </div>
      </div>
    );
  }

  if (isEditing && profileData) {
    return (
      <EditProfileForm
        profileData={{
          ...profileData,
          email: profileData.email || authUser.email || "", // Ensure email is always set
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
          profileData={profileData}
          authUser={authUser}
          onEdit={() => setIsEditing(true)}
        />
      )}
    </>
  );
};

export default ProfileCard;