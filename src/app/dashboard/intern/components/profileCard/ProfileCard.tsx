"use client";

import React, { useEffect, useState, useRef } from "react";
import supabase from "@/lib/supabaseClient";
import useUser from "@/utils/hooks/useUser";
import ProfileDisplay from "./profileDisplay";
import EditProfileForm from "./editProfileData";
import { ProfileData } from "../type";

const ProfileCard = () => {
  const { user: authUser, loading: authLoading } = useUser();

  const [profileData, setProfileData] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  async function fetchUserProfile() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", authUser?.id || "")
        .single();

      if (error) throw error;
      setProfileData(data);
      setLoading(false);
      setError(null); // clear any previous error
    } catch (err) {
      setError(error);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    if (!authUser || authLoading) return;
    async function fetchUserProfile() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", authUser?.id || "")
          .single();

        if (error) throw error;
        setProfileData(data);
        setLoading(false);
        setError(null); // clear any previous error
      } catch (err) {
        setError(error);
      } finally {
        setLoading(false);
      }
    }
    fetchUserProfile();
  }, [authUser, authLoading]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">Loading...</div>
    );
  }

  const handleSaveProfile = async (updatedData: ProfileData) => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .update(updatedData)
        .eq("id", authUser?.id);

      if (error) throw error;

      setProfileData(updatedData);
      setIsEditing(false);
    } catch (err) {
      console.error("Failed to save profile", err);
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
        profileData={profileData}
        onSubmit={handleSaveProfile}
        onCancel={() => setIsEditing(false)} // pass this to update profile after saving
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
