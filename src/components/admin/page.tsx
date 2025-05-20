"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ProfileData } from "@/utils/type";
import AdminSidebar from "./adminSidebar/page";

import InternProjects from "./internProject/page";
import InternsList from "./internsList/page";





interface AdminDashboardProps {
  profile: ProfileData;
}

export default function AdminDashboard({ profile }: AdminDashboardProps) {
  // Get the current pathname to determine which content to show
  const pathname = usePathname();
  
  // Determine which page to show based on URL pathname
  const getSelectedPage = () => {
    if (pathname === "/dashboard/admin") return "dashboard";
    if (pathname === "/dashboard/admin/interns") return "interns";
    if (pathname === "/dashboard/admin/projects") return "projects";
    if (pathname === "/dashboard/admin/settings") return "settings";
    return "dashboard"; // Default fallback
  };
  
  const selectedPage = getSelectedPage();

  return (
    <div className="flex h-screen bg-gray-50">
      <AdminSidebar onSelect={() => {}} serverProfile={profile} />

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
                {/* Dashboard Cards */}
                <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-800 mb-2">
                    Active Interns
                  </h2>
                  <p className="text-3xl font-bold text-blue-600">24</p>
                  <p className="text-gray-500 mt-1">4 new this month</p>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-800 mb-2">
                    Current Projects
                  </h2>
                  <p className="text-3xl font-bold text-green-600">12</p>
                  <p className="text-gray-500 mt-1">2 pending approval</p>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-800 mb-2">
                    Tasks Due Today
                  </h2>
                  <p className="text-3xl font-bold text-orange-600">8</p>
                  <p className="text-gray-500 mt-1">3 high priority</p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Activities section was commented out in the original */}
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
                {/* TODO: Replace the empty array with actual interns data when available */}
                <InternsList interns={[]} />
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
                {/* TODO: Replace the empty array with actual projects data when available */}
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
                {/* <SettingsPanel /> */}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}