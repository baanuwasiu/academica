import {
  LayoutDashboard,
  Users,
  GraduationCap,
  ClipboardList,
  FileQuestion,
  DollarSign,
  UserCog,
  LogOut,
  Search,
  GraduationCap as SchoolLogo,
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const menuItems = [
  { title: "Dashboard", url: "/admin", icon: LayoutDashboard },
  { title: "Enrollment", url: "/admin/students", icon: Users },
  { title: "Academics", url: "/admin/academics", icon: GraduationCap },
  { title: "Results", url: "/admin/results", icon: ClipboardList },
  { title: "Examinations", url: "/admin/examinations", icon: FileQuestion },
  { title: "Finance", url: "/admin/finance", icon: DollarSign },
  { title: "Users & Roles", url: "/admin/users", icon: UserCog },
];

export function AdminSidebar() {
  const { open } = useSidebar();
  const { pathname } = useLocation();
  const collapsed = !open;

  const isMenuItemActive = (url: string) => (url === "/admin" ? pathname === url : pathname.startsWith(url));

  const handleLogout = () => {
    toast.success("Logged out successfully");
    setTimeout(() => {
      window.location.href = "/";
    }, 800);
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarContent className="bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col h-full">
        {/* Brand */}
        <div className={`flex items-center gap-3 px-4 pt-5 pb-4 ${collapsed ? "justify-center px-2" : ""}`}>
          <div className="bg-primary rounded-lg p-2 shrink-0">
            <SchoolLogo className="h-5 w-5 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-sm font-bold text-sidebar-foreground truncate">Academica</p>
              <p className="text-[11px] text-sidebar-foreground/60 truncate">Bright Future Academy</p>
            </div>
          )}
        </div>

        {/* Search */}
        {!collapsed ? (
          <div className="px-4 pb-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-sidebar-foreground/50" />
              <Input
                placeholder="Search..."
                className="pl-9 h-9 bg-sidebar-accent/40 border-transparent focus-visible:ring-1 focus-visible:ring-primary text-sidebar-foreground placeholder:text-sidebar-foreground/50"
              />
            </div>
          </div>
        ) : (
          <div className="px-2 pb-3 flex justify-center">
            <Button variant="ghost" size="icon" className="h-9 w-9 text-sidebar-foreground/70 hover:bg-sidebar-accent/60">
              <Search className="h-4 w-4" />
            </Button>
          </div>
        )}

        {/* Nav */}
        <div className="flex-1 overflow-y-auto px-2">
          <SidebarMenu className="gap-1">
            {menuItems.map((item) => {
              const active = isMenuItemActive(item.url);

              return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  asChild
                  tooltip={item.title}
                  isActive={active}
                  className={`h-11 rounded-xl text-sidebar-foreground hover:bg-primary/10 hover:text-primary data-[active=true]:bg-primary data-[active=true]:text-primary-foreground data-[active=true]:hover:bg-primary data-[active=true]:hover:text-primary-foreground ${collapsed ? "!size-10 !p-0 justify-center" : "px-3"}`}
                >
                  <NavLink
                    to={item.url}
                    end={item.url === "/admin"}
                    className={`flex items-center gap-3 ${collapsed ? "justify-center" : ""} text-sm transition-colors`}
                  >
                    <item.icon className="h-5 w-5 shrink-0" />
                    {!collapsed && <span className="font-medium">{item.title}</span>}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </div>

        {/* User info & logout - fixed bottom */}
        <div className={`border-t border-sidebar-border mt-auto ${collapsed ? "p-2" : "p-3"}`}>
          <div className={`flex items-center gap-3 ${collapsed ? "justify-center" : ""}`}>
            <Avatar className="h-9 w-9 shrink-0">
              <AvatarFallback className="bg-primary/15 text-primary text-xs font-semibold">AI</AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-sidebar-foreground truncate">Dr. Amina Ibrahim</p>
                <p className="text-[11px] text-sidebar-foreground/60 truncate">admin@brightfuture.com</p>
              </div>
            )}
            {!collapsed && (
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogout}
                className="h-8 w-8 text-sidebar-foreground/70 hover:text-destructive hover:bg-destructive/10"
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            )}
          </div>
          {collapsed && (
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              className="mt-2 h-9 w-9 mx-auto flex text-sidebar-foreground/70 hover:text-destructive hover:bg-destructive/10"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          )}
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
