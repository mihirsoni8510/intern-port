
import Link from "next/link";
import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar - Simple header with sign in/sign up */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <span className="text-xl font-bold text-indigo-600">InternPort</span>
              </div>
            </div>
            <div className="flex items-center">
              <Link href="/signin" className="px-4 py-2 text-sm font-medium text-indigo-600 hover:text-indigo-500">
                Sign in
              </Link>
              <Link href="/signup" className="ml-4 px-4 py-2 rounded-md text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700">
                Sign up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Brief description of the platform */}
      <div className="relative bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 bg-white pt-6 pb-16 sm:pb-24 lg:pb-24 lg:w-full">
            <main className="mt-5 mx-auto max-w-7xl px-4 sm:mt-10 sm:px-6 md:mt-8 lg:mt-10 lg:px-8">
              <div className="text-center lg:text-left lg:flex lg:items-center lg:gap-12">
                <div className="lg:w-1/2">
                  <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                    <span className="block">InternPort</span>
                    <span className="block text-indigo-600">Manage Intern Progress</span>
                  </h1>
                  <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                    A platform where interns can showcase their profiles, track current and previous tasks, while mentors and admins can assign tasks, monitor progress, and provide feedback.
                  </p>
                  <div className="mt-8 flex flex-col sm:flex-row sm:justify-center lg:justify-start sm:gap-4">
                    <Link href="/intern-login" className="rounded-md px-8 py-3 bg-indigo-600 text-white font-medium hover:bg-indigo-700 md:py-4 md:text-lg">
                      I'm an Intern
                    </Link>
                    <Link href="/admin-login" className="mt-3 sm:mt-0 rounded-md px-8 py-3 bg-gray-100 text-indigo-600 font-medium hover:bg-gray-200 md:py-4 md:text-lg">
                      I'm an Admin/Mentor
                    </Link>
                  </div>
                </div>
                <div className="mt-12 lg:mt-0 lg:w-1/2">
                  <div className="bg-gray-100 rounded-lg overflow-hidden shadow-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
                      <div className="bg-white p-4 rounded shadow">
                        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white mb-4">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-6 w-6">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </div>
                        <h3 className="text-lg font-medium">Intern Profiles</h3>
                        <p className="mt-2 text-sm text-gray-500">Showcase skills and track progress in one place</p>
                      </div>
                      <div className="bg-white p-4 rounded shadow">
                        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white mb-4">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-6 w-6">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                          </svg>
                        </div>
                        <h3 className="text-lg font-medium">Task Management</h3>
                        <p className="mt-2 text-sm text-gray-500">Assign, track and review tasks efficiently</p>
                      </div>
                      <div className="bg-white p-4 rounded shadow">
                        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white mb-4">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-6 w-6">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                          </svg>
                        </div>
                        <h3 className="text-lg font-medium">Feedback System</h3>
                        <p className="mt-2 text-sm text-gray-500">Provide and receive constructive feedback</p>
                      </div>
                      <div className="bg-white p-4 rounded shadow">
                        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white mb-4">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-6 w-6">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                        </div>
                        <h3 className="text-lg font-medium">Progress Tracking</h3>
                        <p className="mt-2 text-sm text-gray-500">Monitor growth and development over time</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}