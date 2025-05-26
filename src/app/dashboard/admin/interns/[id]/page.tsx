import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import InternDetails from "@/components/admin/internDetail/page";
import InternProjects from "@/components/admin/internProjectDetails/page";
import InternsList from "@/components/admin/internsList/page";

interface InternDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function InternDetailPage({ params }: InternDetailPageProps) {
  const { id } = await params;
  
  const supabase = createServerComponentClient({ cookies: () => cookies() });


  // Fetch intern details
  const { data: intern, error: internError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", id)
    .single();
   
  // if (internError) {
  //   console.error("Error fetching intern details:", internError);
  // }

  // Fetch intern's projects
  const { data: projects, error: projectsError } = await supabase
    .from("tasks")
    .select("*")
    .eq("id", id);
    
  if (projectsError) {
    console.error("Error fetching intern projects:", projectsError);
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link 
          href="/dashboard/admin" 
          className="text-indigo-600 hover:text-indigo-900 flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          Back to Admin Dashboard
        </Link>
      </div>

      {internError ? (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          Error loading intern: {internError.message}
        </div>
      ) : intern ? ( 
        <div className="space-y-8">
          <InternDetails intern={intern} />
          <InternProjects projects={projects ?? []} />
        </div>
      ) : (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
          Intern not found
        </div>
      )}
    </div>
  );
}