import { useState, useEffect } from "react";
import { Home, User, Clipboard, Book, LogOut, Settings, Bell, ChevronLeft, ChevronRight, Moon, Sun } from "lucide-react";

export default function Sidebar({ onSelect }) {
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [activePage, setActivePage] = useState("home");
  const [notifications, setNotifications] = useState(3);
  const [time, setTime] = useState(new Date());

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 60000);
    
    return () => clearInterval(timer);
  }, []);

  // Handle navigation and active state
  const handleNavigation = (page) => {
    setActivePage(page);
    onSelect?.(page);
  };

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    // You would typically apply a dark class to your root element here
  };

  // Format time for the clock
  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <aside 
      className={`${collapsed ? 'w-20' : 'w-72'} ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-white'} 
      h-screen relative transition-all duration-300 shadow-lg flex flex-col justify-between`}
    >
      {/* Toggle button */}
      <button 
        onClick={() => setCollapsed(!collapsed)}
        className={`absolute -right-3 top-10 bg-blue-600 rounded-full p-1 text-white shadow-md z-10 hover:bg-blue-700 transition-colors`}
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>

      <div className="flex flex-col h-full">
        {/* Header */}
        <div className={`py-6 ${collapsed ? 'px-4' : 'px-6'} flex items-center border-b ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
          {!collapsed && (
            <div className="mr-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                IP
              </div>
            </div>
          )}
          {!collapsed && (
            <div>
              <h2 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-800'} text-lg`}>Intern Portal</h2>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {time.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
              </p>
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
          <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
            <div className="flex items-center">
              <div className="h-12 w-12 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center text-white font-medium">
                JD
              </div>
              <div className="ml-3">
                <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>John Doe</p>
                <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Software Intern</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className={`flex-grow ${collapsed ? 'px-2 py-8' : 'px-4 py-6'}`}>
          <ul className="space-y-2">
            <li>
              <button 
                onClick={() => handleNavigation("home")}
                className={`w-full flex items-center ${collapsed ? 'justify-center' : 'justify-start'} p-3 rounded-lg 
                ${activePage === "home" 
                  ? `${darkMode ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600'}`
                  : `${darkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'}`} 
                transition-all group`}
              >
                <Home className={`${collapsed ? 'w-6 h-6' : 'w-5 h-5 mr-3'} 
                  ${activePage === "home"
                    ? "text-current"
                    : `${darkMode ? 'text-gray-400' : 'text-gray-500'} group-hover:${darkMode ? 'text-white' : 'text-blue-600'}`}`} 
                />
                {!collapsed && <span className="font-medium">Home</span>}
              </button>
            </li>
            <li>    
              <button 
                onClick={() => handleNavigation("profile")}
                className={`w-full flex items-center ${collapsed ? 'justify-center' : 'justify-start'} p-3 rounded-lg 
                ${activePage === "profile" 
                  ? `${darkMode ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600'}`
                  : `${darkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'}`} 
                transition-all group`}
              >
                <User className={`${collapsed ? 'w-6 h-6' : 'w-5 h-5 mr-3'} 
                  ${activePage === "profile"
                    ? "text-current"
                    : `${darkMode ? 'text-gray-400' : 'text-gray-500'} group-hover:${darkMode ? 'text-white' : 'text-blue-600'}`}`} 
                />
                {!collapsed && <span className="font-medium">Profile</span>}
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigation("tasks")}
                className={`w-full flex items-center ${collapsed ? 'justify-center' : 'justify-start'} p-3 rounded-lg 
                ${activePage === "tasks" 
                  ? `${darkMode ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600'}`
                  : `${darkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'}`} 
                transition-all group`}
              >
                <Clipboard className={`${collapsed ? 'w-6 h-6' : 'w-5 h-5 mr-3'} 
                  ${activePage === "tasks"
                    ? "text-current"
                    : `${darkMode ? 'text-gray-400' : 'text-gray-500'} group-hover:${darkMode ? 'text-white' : 'text-blue-600'}`}`} 
                />
                {!collapsed && (
                  <div className="flex justify-between items-center w-full">
                    <span className="font-medium">Tasks</span>
                    <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      3
                    </span>
                  </div>
                )}
                {collapsed && notifications > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                    {notifications}
                  </span>
                )}
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavigation("resources")} 
                className={`w-full flex items-center ${collapsed ? 'justify-center' : 'justify-start'} p-3 rounded-lg 
                ${activePage === "resources" 
                  ? `${darkMode ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600'}`
                  : `${darkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'}`} 
                transition-all group`}
              >
                <Book className={`${collapsed ? 'w-6 h-6' : 'w-5 h-5 mr-3'} 
                  ${activePage === "resources"
                    ? "text-current"
                    : `${darkMode ? 'text-gray-400' : 'text-gray-500'} group-hover:${darkMode ? 'text-white' : 'text-blue-600'}`}`} 
                />
                {!collapsed && <span className="font-medium">Resources</span>}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </aside>
  );
}