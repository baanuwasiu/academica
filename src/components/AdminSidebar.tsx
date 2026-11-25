import {
  LayoutDashboard, Users, GraduationCap, ClipboardList, FileQuestion, UserCog,
  LogOut, Search, CalendarCheck, CalendarDays, UserPlus,
  Wallet, Briefcase, HeartPulse, Bus, MessageSquare, BarChart3, FileText, ReceiptText,
  Gauge, ArrowLeftRight, BookOpen, BookText, Scale, FileBarChart,
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Sidebar, SidebarContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar,
} from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { AmisMark } from "@/components/brand/AmisMark";
import { toast } from "sonner";

type Item = { title: string; url: string; icon: React.ComponentType<{ className?: string }>; exact?: boolean };
type Group = { label: string; items: Item[] };

const groups: Group[] = [
  { label: "Core", items: [
    { title: "Dashboard", url: "/admin", icon: LayoutDashboard, exact: true },
    { title: "Enrollment", url: "/admin/students", icon: Users },
    { title: "Academics", url: "/admin/academics", icon: GraduationCap },
    { title: "Attendance", url: "/admin/attendance", icon: CalendarCheck },
    { title: "Timetable", url: "/admin/timetable", icon: CalendarDays },
    { title: "Results", url: "/admin/results", icon: ClipboardList },
    { title: "Examinations", url: "/admin/examinations", icon: FileQuestion },
  ]},
  { label: "Finance", items: [
    { title: "Overview", url: "/admin/finance", icon: Gauge, exact: true },
    { title: "Fees", url: "/admin/finance/fees", icon: Wallet, exact: true },
    { title: "Transactions", url: "/admin/finance/transactions", icon: ArrowLeftRight, exact: true },
    { title: "Journals", url: "/admin/finance/journals", icon: BookOpen, exact: true },
    { title: "General ledger", url: "/admin/finance/ledger", icon: BookText, exact: true },
    { title: "Trial balance", url: "/admin/finance/trial-balance", icon: Scale, exact: true },
    { title: "Reports", url: "/admin/finance/reports", icon: FileBarChart, exact: true },
  ]},
  { label: "Operations", items: [
    { title: "Admissions", url: "/admin/admissions", icon: UserPlus },
    { title: "Subscription", url: "/admin/billing", icon: ReceiptText },
    { title: "Payroll", url: "/admin/payroll", icon: Wallet },
    { title: "Staff HR", url: "/admin/hr", icon: Briefcase },
  ]},
  { label: "School life", items: [
    { title: "Behavior & Health", url: "/admin/wellbeing", icon: HeartPulse },
    { title: "Transport & Hostel", url: "/admin/facilities", icon: Bus },
    { title: "Communication", url: "/admin/communication", icon: MessageSquare },
  ]},
  { label: "Insights", items: [
    { title: "Analytics", url: "/admin/analytics", icon: BarChart3 },
    { title: "Reports & Documents", url: "/admin/reports", icon: FileText },
  ]},
  { label: "System", items: [
    { title: "Users & Roles", url: "/admin/users", icon: UserCog },
  ]},
];

export function AdminSidebar() {
  const { open } = useSidebar();
  const { pathname } = useLocation();
  const collapsed = !open;
  const isActive = (item: Item) =>
    item.exact ? pathname === item.url : pathname === item.url || pathname.startsWith(`${item.url}/`);

  const handleLogout = () => {
    toast.success("Logged out successfully");
    setTimeout(() => { window.location.href = "/"; }, 800);
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarContent className="bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col h-full">
        {/* Brand */}
        <div className={`flex items-center gap-3 px-4 pt-5 pb-4 ${collapsed ? "justify-center px-2" : ""}`}>
          <div className="grid place-items-center h-10 w-10 rounded-xl bg-[hsl(var(--gold))] text-[hsl(var(--gold-foreground))] shrink-0">
            <AmisMark className="h-6 w-6" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="font-display text-sm font-bold text-sidebar-foreground truncate">Academica</p>
              <p className="text-[11px] text-sidebar-foreground/60 truncate">Al-Hikmah Academy</p>
            </div>
          )}
        </div>

        {/* Search */}
        {!collapsed ? (
          <div className="px-4 pb-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-sidebar-foreground/50" />
              <Input placeholder="Search..." className="pl-9 h-9 bg-sidebar-accent/40 border-transparent focus-visible:ring-1 focus-visible:ring-primary text-sidebar-foreground placeholder:text-sidebar-foreground/50" />
            </div>
          </div>
        ) : (
          <div className="px-2 pb-3 flex justify-center">
            <Button variant="ghost" size="icon" className="h-9 w-9 text-sidebar-foreground/70 hover:bg-sidebar-accent/60"><Search className="h-4 w-4" /></Button>
          </div>
        )}

        {/* Nav Groups */}
        <div className="flex-1 overflow-y-auto px-2 pb-2">
          {groups.map((g) => (
            <div key={g.label} className="mb-3">
              {!collapsed && (
                <p className="px-3 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-sidebar-foreground/50">{g.label}</p>
              )}
              {collapsed && <div className="my-2 mx-2 border-t border-sidebar-border/60" />}
              <SidebarMenu className="gap-1">
                {g.items.map((item) => {
                  const active = isActive(item);
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        tooltip={item.title}
                        isActive={active}
                        className={`h-10 rounded-xl text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground data-[active=true]:hover:bg-sidebar-primary data-[active=true]:hover:text-sidebar-primary-foreground ${collapsed ? "!size-10 !p-0 justify-center" : "px-3"}`}
                      >
                        <NavLink to={item.url} end={item.exact} className={`flex items-center gap-3 ${collapsed ? "justify-center" : ""} text-sm transition-colors`}>
                          <item.icon className="h-5 w-5 shrink-0" />
                          {!collapsed && <span className="font-medium truncate">{item.title}</span>}
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </div>
          ))}
        </div>

        {/* User info & logout */}
        <div className={`border-t border-sidebar-border mt-auto ${collapsed ? "p-2" : "p-3"}`}>
          <div className={`flex items-center gap-3 ${collapsed ? "justify-center" : ""}`}>
            <Avatar className="h-9 w-9 shrink-0"><AvatarFallback className="bg-primary/15 text-primary text-xs font-semibold">AI</AvatarFallback></Avatar>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-sidebar-foreground truncate">Dr. Amina Ibrahim</p>
                <p className="text-[11px] text-sidebar-foreground/60 truncate">admin@alhikmah.edu.ng</p>
              </div>
            )}
            {!collapsed && (
              <Button variant="ghost" size="icon" onClick={handleLogout} className="h-8 w-8 text-sidebar-foreground/70 hover:text-destructive hover:bg-destructive/10" title="Logout"><LogOut className="h-4 w-4" /></Button>
            )}
          </div>
          {collapsed && (
            <Button variant="ghost" size="icon" onClick={handleLogout} className="mt-2 h-9 w-9 mx-auto flex text-sidebar-foreground/70 hover:text-destructive hover:bg-destructive/10" title="Logout"><LogOut className="h-4 w-4" /></Button>
          )}
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
