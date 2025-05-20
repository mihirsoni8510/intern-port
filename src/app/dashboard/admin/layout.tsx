import AdminSidebar from "@/components/admin/adminSidebar/page";
import { PropsWithChildren } from "react";

export default function AdminLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* <AdminSidebar /> */}
      {/* <main className="flex-1 p-6">{children}</main> */}
      <main className="flex-1 ">{children}</main>
    </div>
  );
}
