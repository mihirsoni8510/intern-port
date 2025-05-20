import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import InternsList from "@/components/admin/internList/page";

export default async function AdminDashboardPage() {
  const cookieStore = cookies();
  const supabase = createServerComponentClient({ cookies: () => cookieStore });

  const { data, error: userError } = await supabase.auth.getUser();

  if (userError || !data.user) {
    console.error("User authentication error:", userError);
    return redirect("/login");
  }

  const userRole = data.user?.app_metadata?.role;

  if (userRole) {
    if (userRole === "super-admin") {
    } else {
      return redirect("/dashboard/intern");
    }
  }

  const { data: interns, error: internsError } = await supabase
    .from("profiles")
    .select("*");

  if (internsError) {
    console.error("Error fetching interns:", internsError);
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Admin Dashboard
        </h1>
        <p className="text-gray-600">Welcome, {data.user.email}</p>
        <p className="text-gray-600">Role: {userRole || "Unknown"}</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Interns Management 
        </h2>

        {internsError ? (
          <p className="text-red-500">
            Error loading interns: {internsError.message}
          </p>
        ) : (
          <>
            <InternsList interns={interns || []} />
          </>
        )}
      </div>
    </div>
  );
}
