"use client";

import { useEffect, useState } from "react";
import { Intern, ProfileData } from "@/utils/type";
import AdminSidebar from "./adminSidebar/page";
import InternProjects from "./internProject/page";
import InternsList from "./internsList/page";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

interface AdminDashboardProps {
  profile: ProfileData;
}

export default function AdminDashboard({ profile }: AdminDashboardProps) {
  const [selectedPage, setSelectedPage] = useState("dashboard");
  const [interns, setInterns] = useState<Intern[]>([]);
  const [dashboardStats, setDashboardStats] = useState({
    activeInterns: 0,
    newThisMonth: 0,
    currentProjects: 12,
    pendingProjects: 2,
    tasksDueToday: 8,
    highPriorityTasks: 3
  });
  const [loading, setLoading] = useState(false);
  const supabase = createClientComponentClient();

  // Fetch interns data for dashboard stats
  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        const { data: internsData, error } = await supabase
          .from("profiles")
          .select("*");

        if (error) {
          console.error("Failed to fetch interns", error);
        } else {
          // Calculate active interns
          const activeInternsCount = internsData?.length || 0;
          
          // Calculate new interns this month (you can modify this logic based on your date field)
          const currentDate = new Date();
          const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
          
          const newThisMonth = internsData?.filter(intern => {
            // Assuming you have a 'created_at' field in your profiles table
            if (intern.created_at) {
              const createdDate = new Date(intern.created_at);
              return createdDate >= firstDayOfMonth;
            }
            return false;
          }).length || 0;

          setDashboardStats(prev => ({
            ...prev,
            activeInterns: activeInternsCount,
            newThisMonth: newThisMonth
          }));

          // Set interns data for the interns page
          if (selectedPage === "interns") {
            setInterns(internsData || []);
          }
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [selectedPage, supabase]);

  // Additional effect for fetching interns when switching to interns page
  useEffect(() => {
    if (selectedPage === "interns" && interns.length === 0) {
      const fetchInterns = async () => {
        const { data, error } = await supabase.from("profiles").select("*");

        if (error) {
          console.error("Failed to fetch interns", error);
        } else {
          setInterns(data || []);
        }
      };

      fetchInterns();
    }
  }, [selectedPage, supabase, interns.length]);

  return (
    <div className="flex h-screen bg-gray-50">
      <AdminSidebar onSelect={setSelectedPage} serverProfile={profile} />

      <main className="flex-grow p-8">
        <div className="max-w-7xl mx-auto">
          {selectedPage === "dashboard" && (
            <>
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                  Admin Dashboard
                </h1>
                <p className="text-gray-500 mt-1">
                  Manage interns, projects, and system settings
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-800 mb-2">
                    Active Interns
                  </h2>
                  <p className="text-3xl font-bold text-blue-600">
                    {loading ? "..." : dashboardStats.activeInterns}
                  </p>
                  <p className="text-gray-500 mt-1">
                    {/* {dashboardStats.newThisMonth} new this month */}
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-800 mb-2">
                    Current Projects
                  </h2>
                  <p className="text-3xl font-bold text-green-600">
                    {dashboardStats.currentProjects}
                  </p>
                  <p className="text-gray-500 mt-1">
                    {dashboardStats.pendingProjects} pending approval
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-800 mb-2">
                    Tasks Due Today
                  </h2>
                  <p className="text-3xl font-bold text-orange-600">
                    {dashboardStats.tasksDueToday}
                  </p>
                  <p className="text-gray-500 mt-1">
                    {dashboardStats.highPriorityTasks} high priority
                  </p>
                </div>
              </div>
            </>
          )}

          {selectedPage === "interns" && (
            <>
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                  Manage Interns
                </h1>
                <p className="text-gray-500 mt-1">
                  View and manage intern profiles and assignments
                </p>
              </div>
              <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
                <InternsList interns={interns} />
              </div>
            </>
          )}

          {selectedPage === "projects" && (
            <>
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Projects</h1>
                <p className="text-gray-500 mt-1">
                  Manage ongoing and upcoming projects
                </p>
              </div>
              <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
                <InternProjects projects={[]} />
              </div>
            </>
          )}

          {selectedPage === "settings" && (
            <>
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                  Admin Settings
                </h1>
                <p className="text-gray-500 mt-1">
                  Configure system settings and permissions
                </p>
              </div>
              <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
                {/* SettingsPanel component or form can go here */}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}