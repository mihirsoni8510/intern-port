'use client';


import { useAuth } from "@/components/authProvider";
import { useRouter } from "next/navigation";

import { useEffect } from "react";



export default function InternDashboard() {
  const { user } = useAuth();
  const router = useRouter();

  // useEffect(() => {
  //   if(user && user.role !== 'intern'){
  //     router.push('/dashboard/admin');
  //   }
  // },[user]);

  return (
    <div>
      <h1>Intern Dashboard</h1>
      <p>Welcome, {user?.email}</p>
    </div>
  );
}
