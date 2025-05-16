"use client";
import { useState, useEffect } from "react";
import {
  Home,
  User,
  Clipboard,
  Book,
  ChevronLeft,
  ChevronRight,
  LogOut
} from "lucide-react";
import { ProfileData } from "@/app/dashboard/intern/components/type";

interface SidebarProps {
  onSelect?: (page: string) => void;
  serverProfile: ProfileData | null;
}

export default function Sidebar({ onSelect, serverProfile }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [activePage, setActivePage] = useState("home");
  const [notifications, setNotifications] = useState(3);
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const timer = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const handleNavigation = (page: string): void => {
    setActivePage(page);
    onSelect?.(page);
  };

  const handleLogout = async () => {
   
    try {
      const { createClientComponentClient } = await import("@supabase/auth-helpers-nextjs");
      const supabase = createClientComponentClient();
      await supabase.auth.signOut();
      
      // Redirect to login page after successful logout
      window.location.href = "/login"; // or use Next.js router
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  return (
    <aside
      className={`${collapsed ? "w-20" : "w-72"} ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-white"
      } 
      h-screen relative transition-all duration-300 shadow-lg flex flex-col justify-between`}
    >
      {/* Toggle button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-10 bg-blue-600 rounded-full p-1 text-white shadow-md z-10 hover:bg-blue-700 transition-colors"
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>

      <div className="flex flex-col h-full">
        {/* Header */}
        <div
          className={`py-6 ${
            collapsed ? "px-4" : "px-6"
          } flex items-center border-b ${
            darkMode ? "border-gray-700" : "border-gray-100"
          }`}
        >
          {!collapsed && (
            <div className="mr-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                IP
              </div>
            </div>
          )}
          {!collapsed && (
            <div>
              <h2
                className={`font-bold ${
                  darkMode ? "text-white" : "text-gray-800"
                } text-lg`}
              >
                Intern Portal
              </h2>
              {time && (
                <p
                  className={`text-xs ${
                    darkMode ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  {time.toLocaleDateString(undefined, {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              )}
            </div>
          )}
          {collapsed && (
            <div className="w-full flex justify-center">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                IP
              </div>
            </div>
          )}
        </div>

        {/* User Info */}
        {!collapsed && (
          <div
            className={`px-6 py-4 border-b ${
              darkMode ? "border-gray-700" : "border-gray-100"
            }`}
          >
            <div className="flex items-center">
              <div className="h-12 w-12 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center text-white font-medium">
                JD
              </div>
              <div className="ml-3">
                <p
                  className={`font-medium ${
                    darkMode ? "text-white" : "text-gray-800"
                  }`}
                >
                  {serverProfile?.full_name || "No Name"}
                </p>
                <p
                  className={`text-xs ${
                    darkMode ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  {serverProfile?.position || "No Position"}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className={`flex-grow ${collapsed ? "px-2 py-8" : "px-4 py-6"}`}>
          <ul className="space-y-2">
            {[
              { id: "home", label: "Home", icon: Home },
              { id: "profile", label: "Profile", icon: User },
              { id: "tasks", label: "Tasks", icon: Clipboard },
              { id: "resources", label: "Resources", icon: Book },
            ].map(({ id, label, icon: Icon }) => (
              <li key={id}>
                <button
                  onClick={() => handleNavigation(id)}
                  className={`w-full flex items-center ${
                    collapsed ? "justify-center" : "justify-start"
                  } p-3 rounded-lg 
                    ${
                      activePage === id
                        ? `${
                            darkMode
                              ? "bg-blue-600 text-white"
                              : "bg-blue-50 text-blue-600"
                          }`
                        : `${
                            darkMode
                              ? "text-gray-300 hover:bg-gray-800"
                              : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                          }`
                    }
                    transition-all group`}
                >
                  <Icon
                    className={`${collapsed ? "w-6 h-6" : "w-5 h-5 mr-3"} ${
                      activePage === id
                        ? "text-current"
                        : `${
                            darkMode ? "text-gray-400" : "text-gray-500"
                          } group-hover:${
                            darkMode ? "text-white" : "text-blue-600"
                          }`
                    }`}
                  />
                  {!collapsed && <span className="font-medium">{label}</span>}
                  {id === "tasks" && !collapsed && notifications > 0 && (
                    <span className="ml-auto bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {notifications}
                    </span>
                  )}
                  {id === "tasks" && collapsed && notifications > 0 && (
                    <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                      {notifications}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        
        {/* Logout Button */}
        <div className={`${collapsed ? "px-2 pb-6" : "px-4 pb-6"}`}>
          <button
            onClick={handleLogout}
            className={`w-full flex items-center ${
              collapsed ? "justify-center" : "justify-start"
            } p-3 rounded-lg ${
              darkMode
                ? "text-gray-300 hover:bg-red-700 hover:text-white"
                : "text-gray-700 hover:bg-red-50 hover:text-red-600"
            } transition-all group`}
          >
            <LogOut
              className={`${collapsed ? "w-6 h-6" : "w-5 h-5 mr-3"} ${
                darkMode ? "text-gray-400" : "text-gray-500"
              } group-hover:${darkMode ? "text-white" : "text-red-600"}`}
            />
            {!collapsed && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </div>
    </aside>
  );
}