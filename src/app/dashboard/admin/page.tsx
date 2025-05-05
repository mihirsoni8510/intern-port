"use client";

import { useAuth } from "@/components/authProvider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";


export default function AdminDashboard() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      if (user.role !== 'admin') {
        router.push('/dashboard/intern');
      }
    } else {
      // User not logged in
      router.push('/login');
    }
  }, [user]);
  

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>Welcome, {user?.email}</p>
    </div>
  );
}