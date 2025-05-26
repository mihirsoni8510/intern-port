import { useEffect } from "react";
import supabase from "@/lib/supabaseClient";
import { toast } from "sonner";
import useUser from "@/utils/hooks/useUser";

const useProjectRealtime = () => {
  const { user } = useUser();

  useEffect(() => {
    if (!user?.id) return;

    const channel = supabase
      .channel("realtime-projects")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "projects",
        },
        (payload) => {
          const newProject = payload.new;

          // Check if this intern is assigned to this project
          if (newProject.assignee?.includes(user.id)) {
            toast.info(`New project assigned: ${newProject.project_name}`);
            // Optionally refresh the task list or fetch new projects
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);
};

export default useProjectRealtime;
