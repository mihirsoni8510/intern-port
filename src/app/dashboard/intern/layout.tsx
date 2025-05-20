import InternDashboard from "@/components/intern/page";


import React, { ReactNode } from "react";

export default function InternLayout({ children }: { children: ReactNode }) {
  return (
    <div>      
      <div className="flex">
        <main className="flex-1 ">{children}</main>
      </div>
    </div>
  );
}
