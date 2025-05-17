
import { ProfileData } from "@/utils/type";
import { UserIcon, BriefcaseIcon, BuildingOfficeIcon, AcademicCapIcon, CalendarIcon, EnvelopeIcon } from "@heroicons/react/24/outline";

interface ProfileDisplayProps {
  serverProfile: ProfileData;
  authUser?: { email: string };
  onEdit?: () => void;
  showEditButton?: boolean; // New prop to control edit button visibility
}

const ProfileDisplay: React.FC<ProfileDisplayProps> = ({
  serverProfile,
  authUser,
  onEdit,
  showEditButton = true, // Default to showing the button unless specified otherwise
}) => {
  const formattedStartDate = serverProfile?.start_date
    ? new Date(serverProfile.start_date).toLocaleDateString()
    : "Not specified";
    
  // Get initials for the avatar
  const getInitials = () => {
    if (!serverProfile?.full_name) return "?";
    return serverProfile.full_name
      .split(" ")
      .map(name => name[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  // Generate random background color based on name
  const getAvatarBg = () => {
    const colors = [
      "bg-blue-500", "bg-emerald-500", "bg-purple-500", 
      "bg-pink-500", "bg-amber-500", "bg-indigo-500"
    ];
    
    if (!serverProfile?.full_name) return colors[0];
    const nameSum = serverProfile.full_name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[nameSum % colors.length];
  };

  return (
    <div className="max-w-4xl mx-auto bg-gray-50 rounded-xl">
      <div className="bg-white shadow-lg rounded-xl overflow-hidden">
        {/* Header Banner */}
        <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-700"></div>
        
        {/* Profile Info */}
        <div className="relative px-6 pt-16 pb-8">
          {/* Avatar */}
          <div className="absolute -top-16 left-6 flex justify-center">
            <div className={`h-32 w-32 rounded-full flex items-center justify-center text-3xl font-bold text-white ${getAvatarBg()} border-4 border-white shadow-lg`}>
              {getInitials()}
            </div>
          </div>
          
          {/* Profile Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                {serverProfile?.full_name || "Your Profile"}
              </h1>
              <p className="text-gray-600 mt-1">{serverProfile?.position || "Position not specified"}</p>
            </div>
            {/* Only show the Edit button if showEditButton is true */}
            {showEditButton && onEdit && (
              <button
                onClick={onEdit}
                className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg flex items-center space-x-2 font-medium"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                </svg>
                <span>Edit Profile</span>
              </button>
            )}
          </div>
          
          {/* Main Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Left Column - Personal Info */}
            <div className="col-span-2">
              <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-800">Personal Information</h2>
                </div>
                <div className="p-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <ProfileField 
                      icon={<UserIcon className="h-5 w-5 text-blue-500" />}
                      title="Full Name" 
                      value={serverProfile?.full_name} 
                    />
                    <ProfileField 
                      icon={<EnvelopeIcon className="h-5 w-5 text-blue-500" />}
                      title="Email" 
                      value={serverProfile?.email || (authUser?.email || "")} 
                    />
                    <ProfileField 
                      icon={<BriefcaseIcon className="h-5 w-5 text-blue-500" />}
                      title="Position" 
                      value={serverProfile?.position} 
                    />
                    <ProfileField 
                      icon={<BuildingOfficeIcon className="h-5 w-5 text-blue-500" />}
                      title="Department" 
                      value={serverProfile?.department} 
                    />
                    <ProfileField 
                      icon={<AcademicCapIcon className="h-5 w-5 text-blue-500" />}
                      title="Mentor" 
                      value={serverProfile?.mentor} 
                    />
                    <ProfileField 
                      icon={<CalendarIcon className="h-5 w-5 text-blue-500" />}
                      title="Start Date" 
                      value={formattedStartDate} 
                    />
                  </div>
                  
                  {/* Biography */}
                  <div className="pt-4 border-t border-gray-100">
                    <h3 className="text-md font-medium text-gray-700 mb-3">Biography</h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-700 whitespace-pre-line">
                        {serverProfile?.biography || "No biography provided"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Column - Skills */}
            <div className="col-span-1">
              <div className="bg-white rounded-xl border border-gray-100 h-full overflow-hidden">
                <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-800">Skills & Expertise</h2>
                </div>
                <div className="p-6">
                  {(serverProfile?.skills ?? []).length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {serverProfile.skills?.map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1.5 bg-blue-100 text-blue-800 rounded-full text-sm font-medium inline-flex items-center"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="py-8 text-center">
                      <div className="text-gray-400 mx-auto mb-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </div>
                      <p className="text-gray-500">No skills specified yet</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ProfileFieldProps {
  icon?: React.ReactNode;
  title: string;
  value: string | null | undefined;
}

const ProfileField: React.FC<ProfileFieldProps> = ({ icon, title, value }) => (
  <div className="flex items-start space-x-3">
    {icon && <div className="mt-0.5">{icon}</div>}
    <div>
      <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      <p className="mt-1 text-md text-gray-800">{value || "Not specified"}</p>
    </div>
  </div>
);

export default ProfileDisplay;


// import React from "react";

// import { UserIcon, BriefcaseIcon, BuildingOfficeIcon, AcademicCapIcon, CalendarIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
// import { ProfileData } from "@/utils/type";

// interface ProfileDisplayProps {
//   serverProfile: ProfileData;
//   authUser: { email: string };
//   onEdit: () => void;
// }

// const ProfileDisplay: React.FC<ProfileDisplayProps> = ({
//   serverProfile,
//   authUser,
//   onEdit,
// }) => {
//   const formattedStartDate = serverProfile?.start_date
//     ? new Date(serverProfile.start_date).toLocaleDateString()
//     : "Not specified";
    
//   // Get initials for the avatar
//   const getInitials = () => {
//     if (!serverProfile?.full_name) return "?";
//     return serverProfile.full_name
//       .split(" ")
//       .map(name => name[0])
//       .join("")
//       .toUpperCase()
//       .substring(0, 2);
//   };

//   // Generate random background color based on name
//   const getAvatarBg = () => {
//     const colors = [
//       "bg-blue-500", "bg-emerald-500", "bg-purple-500", 
//       "bg-pink-500", "bg-amber-500", "bg-indigo-500"
//     ];
    
//     if (!serverProfile?.full_name) return colors[0];
//     const nameSum = serverProfile.full_name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
//     return colors[nameSum % colors.length];
//   };

//   return (
//     <div className="max-w-4xl mx-auto  bg-gray-50 rounded-xl">
//       <div className="bg-white shadow-lg rounded-xl overflow-hidden">
//         {/* Header Banner */}
//         <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-700"></div>
        
//         {/* Profile Info */}
//         <div className="relative px-6 pt-16 pb-8">
//           {/* Avatar */}
//           <div className="absolute -top-16 left-6 flex justify-center">
//             <div className={`h-32 w-32 rounded-full flex items-center justify-center text-3xl font-bold text-white ${getAvatarBg()} border-4 border-white shadow-lg`}>
//               {getInitials()}
//             </div>
//           </div>
          
//           {/* Profile Header */}
//           <div className="flex justify-between items-center mb-8">
//             <div>
//               <h1 className="text-3xl font-bold text-gray-800">
//                 {serverProfile?.full_name || "Your Profile"}
//               </h1>
//               <p className="text-gray-600 mt-1">{serverProfile?.position || "Position not specified"}</p>
//             </div>
//             <button
//               onClick={onEdit}
//               className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg flex items-center space-x-2 font-medium"
//             >
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
//                 <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
//               </svg>
//               <span>Edit Profile</span>
//             </button>
//           </div>
          
//           {/* Main Content */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {/* Left Column - Personal Info */}
//             <div className="col-span-2">
//               <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
//                 <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
//                   <h2 className="text-lg font-semibold text-gray-800">Personal Information</h2>
//                 </div>
//                 <div className="p-6 space-y-6">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <ProfileField 
//                       icon={<UserIcon className="h-5 w-5 text-blue-500" />}
//                       title="Full Name" 
//                       value={serverProfile?.full_name} 
//                     />
//                     <ProfileField 
//                       icon={<EnvelopeIcon className="h-5 w-5 text-blue-500" />}
//                       title="Email" 
//                       value={serverProfile?.email || authUser.email} 
//                     />
//                     <ProfileField 
//                       icon={<BriefcaseIcon className="h-5 w-5 text-blue-500" />}
//                       title="Position" 
//                       value={serverProfile?.position} 
//                     />
//                     <ProfileField 
//                       icon={<BuildingOfficeIcon className="h-5 w-5 text-blue-500" />}
//                       title="Department" 
//                       value={serverProfile?.department} 
//                     />
//                     <ProfileField 
//                       icon={<AcademicCapIcon className="h-5 w-5 text-blue-500" />}
//                       title="Mentor" 
//                       value={serverProfile?.mentor} 
//                     />
//                     <ProfileField 
//                       icon={<CalendarIcon className="h-5 w-5 text-blue-500" />}
//                       title="Start Date" 
//                       value={formattedStartDate} 
//                     />
//                   </div>
                  
//                   {/* Biography */}
//                   <div className="pt-4 border-t border-gray-100">
//                     <h3 className="text-md font-medium text-gray-700 mb-3">Biography</h3>
//                     <div className="bg-gray-50 p-4 rounded-lg">
//                       <p className="text-gray-700 whitespace-pre-line">
//                         {serverProfile?.biography || "No biography provided"}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
            
//             {/* Right Column - Skills */}
//             <div className="col-span-1">
//               <div className="bg-white rounded-xl border border-gray-100 h-full overflow-hidden">
//                 <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
//                   <h2 className="text-lg font-semibold text-gray-800">Skills & Expertise</h2>
//                 </div>
//                 <div className="p-6">
//                   {(serverProfile?.skills ?? []).length > 0 ? (
//                     <div className="flex flex-wrap gap-2">
//                       {serverProfile.skills?.map((skill, index) => (
//                         <span
//                           key={index}
//                           className="px-3 py-1.5 bg-blue-100 text-blue-800 rounded-full text-sm font-medium inline-flex items-center"
//                         >
//                           {skill}
//                         </span>
//                       ))}
//                     </div>
//                   ) : (
//                     <div className="py-8 text-center">
//                       <div className="text-gray-400 mx-auto mb-3">
//                         <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
//                         </svg>
//                       </div>
//                       <p className="text-gray-500">No skills specified yet</p>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// interface ProfileFieldProps {
//   icon?: React.ReactNode;
//   title: string;
//   value: string | null | undefined;
// }

// const ProfileField: React.FC<ProfileFieldProps> = ({ icon, title, value }) => (
//   <div className="flex items-start space-x-3">
//     {icon && <div className="mt-0.5">{icon}</div>}
//     <div>
//       <h3 className="text-sm font-medium text-gray-500">{title}</h3>
//       <p className="mt-1 text-md text-gray-800">{value || "Not specified"}</p>
//     </div>
//   </div>
// );

// export default ProfileDisplay;