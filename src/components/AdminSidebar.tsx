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
    <Sidebar collapsible="icon">
      <SidebarContent className="relative bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col">
        {/* Subtle educational background */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `url(${educationalBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <SidebarGroup className="relative z-10 flex-1">
          <SidebarGroupLabel className={`${open ? "" : "sr-only"} text-sidebar-foreground/60 font-semibold text-xs uppercase tracking-wider`}>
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
                        `flex items-center gap-3 rounded-md px-3 py-2 transition-colors duration-200 ${
                          isActive
                            ? "!bg-sidebar-accent !text-sidebar-accent-foreground font-semibold shadow-sm ring-1 ring-sidebar-border"
                            : "!text-sidebar-foreground hover:!bg-sidebar-accent hover:!text-sidebar-accent-foreground"
                        }`
                      }
                    >
                      <item.icon className="h-5 w-5 shrink-0" />
                      <span className="font-medium">{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Logout */}
        <div className="relative z-10 p-3 border-t border-sidebar-border">
          <Button
            variant="outline"
            className={`w-full justify-start gap-2 bg-transparent border-sidebar-border text-sidebar-foreground hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 ${!open && "px-2"}`}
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
