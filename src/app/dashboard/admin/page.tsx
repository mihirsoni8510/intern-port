// import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
// import { cookies } from "next/headers";
// import { redirect } from "next/navigation";

// export default async function AdminDashboardPage() {
//   const supabase = createServerComponentClient({ cookies: () => cookies()});

//   const { data, error } = await supabase.auth.getUser();

//   if (!data.user || data.user.role !== "admin") {
//     return redirect("/dashboard/intern");
//   }

//   return (
//     <div>
//       <h1>Admin Dashboard (Server Protected)</h1>
//       <p>Welcome, {data.user.email}</p>
//       <p>Role: {data.user.role}</p>
//     </div>
//   );
// }

import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import InternsList from "@/components/admin/internList/page";

export default async function AdminDashboardPage() {
  const supabase = createServerComponentClient({ cookies: () => cookies() });
  
  const { data: userData, error: userError } = await supabase.auth.getUser();
  // console.log(userData,'getuser')
  if (!userData.user || !userData.user.role || userData.user.role !== "super-admin") {
    return redirect("/dashboard/intern");
  }

  // Fetch all interns
  const { data: interns, error: internsError } = await supabase
    .from("profiles")
    .select("*")
    
  console.log(interns,'aa')
  if (internsError) {
    console.error("Error fetching interns:", internsError);
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Welcome, {userData.user.email}</p>
        <p className="text-gray-600">Role: {userData.user.role}</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Interns Management</h2>
        
        {internsError ? (
          <p className="text-red-500">Error loading interns: {internsError.message}</p>
        ) : (
          <InternsList interns={interns || []} />
        )}
      </div>
    </div>
  );
}