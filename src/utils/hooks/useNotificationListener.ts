import { useEffect } from "react";
import { toast } from "sonner";
import supabase from "@/lib/supabaseClient";

const useNotificationListener = (userId: string) => {
  useEffect(() => {
    if (!userId) return;

    const channel = supabase
      .channel("notifications")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "notifications",
          filter: `intern_id=eq.${userId}`,
        },
        (payload) => {
          const notification = payload.new;
          toast.info(`${notification.title}: ${notification.message}`);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId]);
};

export default useNotificationListener;
