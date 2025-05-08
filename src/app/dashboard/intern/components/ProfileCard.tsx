// export default function ProfileCard() {
//   return (
//     <div className="space-y-6">
//       <div className="flex items-center">
//         <div className="h-16 w-16 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center text-white text-xl font-medium">
//           JD
//         </div>
//         <div className="ml-4">
//           <h3 className="text-xl font-semibold text-gray-800">John Doe</h3>
//           <p className="text-gray-500">Software Engineering Intern</p>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <div>
//           <h4 className="text-sm font-medium text-gray-500 mb-1">Email</h4>
//           <p className="text-gray-800">john.doe@example.com</p>
//         </div>
//         <div>
//           <h4 className="text-sm font-medium text-gray-500 mb-1">Department</h4>
//           <p className="text-gray-800">Engineering</p>
//         </div>
//         <div>
//           <h4 className="text-sm font-medium text-gray-500 mb-1">Mentor</h4>
//           <p className="text-gray-800">Sarah Johnson</p>
//         </div>
//         <div>
//           <h4 className="text-sm font-medium text-gray-500 mb-1">Start Date</h4>
//           <p className="text-gray-800">May 1, 2025</p>
//         </div>
//       </div>

//       <div>
//         <h4 className="text-sm font-medium text-gray-500 mb-2">Skills</h4>
//         <div className="flex flex-wrap gap-2">
//           <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">React</span>
//           <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">Next.js</span>
//           <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">Tailwind CSS</span>
//           <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">JavaScript</span>
//           <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">TypeScript</span>
//         </div>
//       </div>

//       <div>
//         <h4 className="text-sm font-medium text-gray-500 mb-2">Biography</h4>
//         <p className="text-gray-700">
//           Computer Science graduate with a passion for web development and UX design.
//           Currently focused on building responsive web applications using React and
//           Next.js. Eager to learn new technologies and contribute to meaningful projects.
//         </p>
//       </div>

//       <div className="pt-4 flex justify-end">
//         <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
//           Edit Profile
//         </button>
//       </div>
//     </div>
//   );
// }

// import useUser from "@/utils/hooks/useUser";
// import { createClient } from "@supabase/supabase-js";
// import { useEffect, useState } from "react";

// const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
// const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// const supabase = createClient(supabaseUrl, supabaseAnonKey);

// export default function ProfileCard() {
//   //state
//   const { user: authUser, loading: authLoading, error: authError } = useUser();
//   const [profileData, setProfileData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   //edit mode
//   const [isEditing, setIsEditing] = useState(false);
//   const [editedUser, setEditedUser] = useState(null);

//   useEffect(() => {
//     async function fetchUserProfile() {
//       if (!authUser) return;

//       try {
//         setLoading(true);

//         const { data, error } = await supabase
//           .from("profiles")
//           .select("*")
//           .eq("id", authUser.id)
//           .single();
//         console.log(fetchUserProfile);
//         if (error) throw error;

//         setProfileData(data);
//       } catch (err) {
//         console.error("Error fetching profile:", err);
//         setError("Failed to load profile data");
//       } finally {
//         setLoading(false);
//       }
//     }

//     if (!authLoading) {
//       fetchUserProfile();
//     }
//   }, [authUser, authLoading]);

//   // handle form input changes
//   // const handlChange = (e) => {
//   //   const { name, value } = e.target;

//   //   if (name == "skills") {
//   //     const skillArray = value.split(',').map(skill => skill.trim());
//   //     setEditedProfile({ ...editedProfile, skills: skillsArray });
//   //   } else {
//   //     setEditedProfile({ ...editedProfile, [name]: value });
//   //   }
//   // };
// }

import supabase from '@/lib/supabaseClient';
import useUser from '@/utils/hooks/useUser';
import React, { useEffect, useState } from 'react'

const ProfileCard = () => {
  const { user: authUser, loading: authLoading, error: authError } = useUser();
    const [profileData, setProfileData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
  
    //edit mode
    const [isEditing, setIsEditing] = useState(false);
    const [editedUser, setEditedUser] = useState(null);
  
    useEffect(() => {
      async function fetchUserProfile() {
        if (!authUser) return;
  
        try {
          setLoading(true);
  
          const { data, error } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", authUser.id)
            .single();
          console.log(data);
          if (error) throw error;
  
          setProfileData(data);
        } catch (err) {
          console.error("Error fetching profile:", err);
          setError("Failed to load profile data");
        } finally {
          setLoading(false);
        }
      }
  
      if (!authLoading) {
        fetchUserProfile();
      }
    }, [authUser, authLoading]);
  return (
    <div>ProfileCard</div>
  )
}

export default ProfileCard