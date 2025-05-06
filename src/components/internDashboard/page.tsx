"use client";

import ProfileCard from "@/app/dashboard/intern/components/ProfileCard";
import TaskList from "@/app/dashboard/intern/components/TaskList";
import Sidebar from "@/components/internDashboard/sideBar";
import { useState } from "react";

export default function InternDashboard() {
    const [selectedPage, setSelectedPage] = useState("home");

    return(
        <div className="flex h-screen bg-gray-50">
            <Sidebar onSelect={setSelectedPage}/>

            <main className="flex-grow p-8 overflow-y-auto">
                <div className="max-w-7xl mx-auto">
                    {selectedPage === "home" && (
                        <>
                            <div className="mb-8">
                                <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
                                <p className="text-gray-500 mt-1">Welcome back to your intern portal</p>
                            </div>
                            
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                {/* Overview Cards */}
                                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                                    <h3 className="font-medium text-gray-700 mb-1">Tasks</h3>
                                    <div className="flex items-baseline">
                                        <span className="text-3xl font-bold text-gray-800">3</span>
                                        <span className="ml-2 text-sm text-red-500">pending</span>
                                    </div>
                                </div>
                                
                                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                                    <h3 className="font-medium text-gray-700 mb-1">Learning Hours</h3>
                                    <div className="flex items-baseline">
                                        <span className="text-3xl font-bold text-gray-800">24</span>
                                        <span className="ml-2 text-sm text-gray-500">this week</span>
                                    </div>
                                </div>
                                
                                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                                    <h3 className="font-medium text-gray-700 mb-1">Progress</h3>
                                    <div className="flex items-baseline">
                                        <span className="text-3xl font-bold text-gray-800">78%</span>
                                        <span className="ml-2 text-sm text-green-500">on track</span>
                                    </div>
                                </div>

                                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                                    <h3 className="font-medium text-gray-700 mb-1">Leave</h3>
                                    <div className="flex items-baseline">
                                        <span className="text-3xl font-bold text-gray-800">10</span>
                                        <span className="ml-2 text-sm text-green-500">this month</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                                    <h2 className="text-lg font-semibold mb-4">Recent Tasks</h2>
                                    <TaskList />
                                </div>
                                
                                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                                    <h2 className="text-lg font-semibold mb-4">My Profile</h2>
                                    <ProfileCard />
                                </div>
                            </div>
                        </>
                    )}
                    
                    {selectedPage === "profile" && (
                        <>
                            <div className="mb-8">
                                <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
                                <p className="text-gray-500 mt-1">View and edit your profile information</p>
                            </div>
                            <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
                                <ProfileCard />
                            </div>
                        </>
                    )}
                    
                    {selectedPage === "tasks" && (
                        <>
                            <div className="mb-8">
                                <h1 className="text-3xl font-bold text-gray-800">My Tasks</h1>
                                <p className="text-gray-500 mt-1">Track and manage your assigned tasks</p>
                            </div>
                            <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
                                <TaskList />
                            </div>
                        </>
                    )}
                    
                    {selectedPage === "resources" && (
                        <>
                            <div className="mb-8">
                                <h1 className="text-3xl font-bold text-gray-800">Resources</h1>
                                <p className="text-gray-500 mt-1">Access learning materials and documentation</p>
                            </div>
                            <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="border border-gray-100 rounded-lg p-5 hover:shadow-md transition-shadow">
                                        <h3 className="font-semibold text-lg mb-2">Getting Started Guide</h3>
                                        <p className="text-gray-600 mb-4">Learn the basics of our company, tools, and workflows.</p>
                                        <button className="text-blue-600 hover:text-blue-800 font-medium">Read More</button>
                                    </div>
                                    
                                    <div className="border border-gray-100 rounded-lg p-5 hover:shadow-md transition-shadow">
                                        <h3 className="font-semibold text-lg mb-2">Development Standards</h3>
                                        <p className="text-gray-600 mb-4">Code style, best practices, and contribution guidelines.</p>
                                        <button className="text-blue-600 hover:text-blue-800 font-medium">Read More</button>
                                    </div>
                                    
                                    <div className="border border-gray-100 rounded-lg p-5 hover:shadow-md transition-shadow">
                                        <h3 className="font-semibold text-lg mb-2">Tech Stack Documentation</h3>
                                        <p className="text-gray-600 mb-4">Detailed information about our technologies.</p>
                                        <button className="text-blue-600 hover:text-blue-800 font-medium">Read More</button>
                                    </div>
                                    
                                    <div className="border border-gray-100 rounded-lg p-5 hover:shadow-md transition-shadow">
                                        <h3 className="font-semibold text-lg mb-2">Learning Resources</h3>
                                        <p className="text-gray-600 mb-4">Tutorials, videos, and reference materials.</p>
                                        <button className="text-blue-600 hover:text-blue-800 font-medium">Read More</button>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </main>
        </div>
    );
}