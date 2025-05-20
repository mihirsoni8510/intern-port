import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import AdminDashboard from "@/components/admin/page";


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


    <AdminDashboard profile={data.user} />
  );
}
