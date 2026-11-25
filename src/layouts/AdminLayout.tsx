import { SidebarProvider } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/AdminSidebar";
import { AdminHeader } from "@/components/AdminHeader";
import { Outlet } from "react-router-dom";

export function AdminLayout() {
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="min-h-screen flex w-full min-w-0">
        <AdminSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <AdminHeader schoolName="Al-Hikmah Academy" />
          <main className="flex-1 p-6 bg-muted/30 min-w-0">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
