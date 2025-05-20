import { redirect } from "next/navigation";
import InternDashboard from "@/components/intern/internDashboard/page";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export default async function InternPage() {
  const supabase = createServerComponentClient({ cookies: () => cookies() });

  // Get the authenticated user
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();
 

  if (userError || !user) {
    console.error("User validation error:", userError);
    redirect("/login");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (profileError) {
    console.error("Profile error:", profileError);

    return <div>Error loading profile: {profileError.message}</div>;
  }
  // Explicitly match user.id and profile.id
  if (profile.id !== user.id) {
    console.error("User ID does not match Profile ID");
    redirect("/login");
  }

  return <InternDashboard profile={profile} />;
}
