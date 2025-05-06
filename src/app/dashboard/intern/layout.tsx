import InternDashboard from "@/components/internDashboard/page";
import Sidebar from "@/components/internDashboard/sideBar";
import Navbar from "@/components/navBar/page";
import React, { ReactNode } from "react";
/** @jsxImportSource react */

export default function InternLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <Navbar />
      <div className="flex">
       <InternDashboard/>
        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}
