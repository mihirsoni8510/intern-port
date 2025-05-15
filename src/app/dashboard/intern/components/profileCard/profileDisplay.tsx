import React from "react";

import { ProfileData } from "../type";

interface ProfileDisplayProps {
  serverProfile: ProfileData;
  authUser: { email: string };
  onEdit: () => void;
}

const ProfileDisplay: React.FC<ProfileDisplayProps> = ({
  serverProfile,
  authUser,
  onEdit,
}) => {
  const formattedStartDate = serverProfile?.start_date
    ? new Date(serverProfile.start_date).toLocaleDateString()
    : "Not specified";

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Your Profile</h1>
        <button
          onClick={onEdit}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Edit Profile
        </button>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {serverProfile?.full_name && (
              <ProfileField
                title="Full Name"
                value={serverProfile?.full_name}
              />
            )}
            {serverProfile?.email && (
              <ProfileField
                title="Email"
                value={serverProfile?.email || authUser.email}
              />
            )}
            {serverProfile?.position && (
              <ProfileField title="Position" value={serverProfile?.position} />
            )}
            {serverProfile?.department && (
              <ProfileField
                title="Department"
                value={serverProfile?.department}
              />
            )}
            {serverProfile?.mentor && (
              <ProfileField title="Mentor" value={serverProfile?.mentor} />
            )}
            <ProfileField title="Start Date" value={formattedStartDate} />
          </div>

          <div className="pt-2">
            <h3 className="text-sm font-medium text-gray-500">Skills</h3>
            {(serverProfile?.skills ?? []).length > 0 ? (
              <div className="mt-2 flex flex-wrap gap-2">
                {serverProfile.skills?.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-1 text-lg">No skills specified</p>
            )}
          </div>

          <div className="pt-2">
            <h3 className="text-sm font-medium text-gray-500">Biography</h3>
            <p className="mt-1 whitespace-pre-line">
              {serverProfile?.biography || "No biography provided"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ProfileFieldProps {
  title: string;
  value: string | null | undefined;
}

const ProfileField: React.FC<ProfileFieldProps> = ({ title, value }) => (
  <div>
    <h3 className="text-sm font-medium text-gray-500">{title}</h3>
    <p className="mt-1 text-lg">{value || "Not specified"}</p>
  </div>
);

export default ProfileDisplay;
