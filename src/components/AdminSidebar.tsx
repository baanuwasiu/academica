import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  ClipboardList,
  DollarSign, 
  UserCog,
  LogOut
} from "lucide-react";
import { NavLink } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import educationalBg from "@/assets/educational-bg.jpg";

const menuItems = [
  { title: "Dashboard", url: "/admin", icon: LayoutDashboard },
  { title: "Students", url: "/admin/students", icon: Users },
  { title: "Academics", url: "/admin/academics", icon: GraduationCap },
  { title: "Results", url: "/admin/results", icon: ClipboardList },
  { title: "Finance", url: "/admin/finance", icon: DollarSign },
  { title: "Users & Roles", url: "/admin/users", icon: UserCog },
];

export function AdminSidebar() {
  const { open } = useSidebar();

  const handleLogout = () => {
    toast.success("Logged out successfully");
    setTimeout(() => {
      window.location.href = "/";
    }, 1000);
  };

  return (
    <Sidebar 
      className={`${open ? "w-64" : "w-16"} relative overflow-hidden`} 
      collapsible="icon"
      style={{
        background: `linear-gradient(135deg, #f8f9fa 0%, #e8f4f8 100%)`,
      }}
    >
      {/* Educational Background Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage: `url(${educationalBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      <SidebarContent className="relative z-10">
        <SidebarGroup>
          <SidebarGroupLabel className={`${open ? "" : "sr-only"} text-slate-600 font-semibold`}>
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <NavLink
                      to={item.url}
                      end={item.url === "/admin"}
                      className={({ isActive }) =>
                        isActive
                          ? "bg-primary/10 text-black font-semibold border-l-4 border-primary shadow-sm"
                          : "text-slate-700 hover:bg-slate-100 hover:text-black transition-all duration-200"
                      }
                    >
                      <item.icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Logout Button */}
        <div className="mt-auto p-4">
          <Button
            variant="outline"
            className={`w-full justify-start gap-2 bg-white/60 border-slate-200 text-slate-700 hover:bg-red-50 hover:text-red-600 hover:border-red-300 transition-all duration-200 ${!open && 'px-2'}`}
            onClick={handleLogout}
          >
            <LogOut className="h-5 w-5" />
            {open && <span className="font-medium">Logout</span>}
          </Button>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
