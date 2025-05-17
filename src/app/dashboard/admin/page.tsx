import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function AdminDashboardPage() {
  const supabase = createServerComponentClient({ cookies: () => cookies()});

  const { data, error } = await supabase.auth.getUser();

  if (!data.user || data.user.role !== "admin") {
    return redirect("/dashboard/intern");
  }

  return (
    <div>
      <h1>Admin Dashboard (Server Protected)</h1>
      <p>Welcome, {data.user.email}</p>
      <p>Role: {data.user.role}</p>
    </div>
  );
}

