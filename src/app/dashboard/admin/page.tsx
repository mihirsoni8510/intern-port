import { redirect } from "next/navigation";
import { createClient } from "@/utils/auth-helpers/server"; // Assuming this is your SSR client
import { cookies } from "next/headers";

export default async function AdminDashboardPage() {
  const cookieStore = cookies();
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return redirect("/signin");
  }

  // Fetch user role from your users table
  const { data: userData, error: userError } = await supabase
    .from("users")
    .select("role")
    .eq("id", user.id)
    .single();

  if (userError || !userData) {
    return redirect("/signin");
  }

  if (userData.role !== "admin") {
    return redirect("/dashboard/intern");
  }

  return (
    <div>
      <h1>Admin Dashboard (Server Protected)</h1>
      <p>Welcome, {user.email}</p>
      <p>Role: {userData.role}</p>
    </div>
  );
}
