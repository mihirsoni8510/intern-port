import { redirect } from "next/navigation";
import InternDashboard from "@/components/internDashboard/page";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export default async function InternPage() {
  const supabase = createServerComponentClient({ cookies: () => cookies() });

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    redirect("/login"); // Redirect to your login page
  }

   const { data: { user }, error: userError } = await supabase.auth.getUser();
  
  if (userError || !user) {
    console.error("User validation error:", userError);
    redirect('/login');
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  console.log(profile);
  if (profileError) {
    console.error("Profile error:", profileError);

    return <div>Error loading profile: {profileError.message}</div>;
  }

  return <InternDashboard profile={profile} />;
}
