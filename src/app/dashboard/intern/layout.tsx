import InternDashboard from "@/components/intern/internDashboard/page";
// import Sidebar from "@/components/internDashboard/sideBar";
import Navbar from "@/components/navBar/page";
import React, { ReactNode } from "react";

export default function InternLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      {/* <Navbar /> */}
      <div className="flex">
        <main className="flex-1 ">{children}</main>
      </div>
    </div>
  );
}
