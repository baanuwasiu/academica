import { Bell, Settings } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { SessionTermSwitcher } from "@/components/session/SessionTermSwitcher";
import { toast } from "sonner";

interface AdminHeaderProps { schoolName?: string; }

export function AdminHeader(_: AdminHeaderProps) {
  const openDialog = (label: string) => toast(`${label} — coming with backend phase`);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center gap-4 px-4">
        <SidebarTrigger className="-ml-1 text-foreground hover:bg-accent hover:text-accent-foreground" />
        <div className="flex-1" />
        <div className="flex items-center gap-2">
          <SessionTermSwitcher />
          <Button variant="ghost" size="icon" className="relative text-foreground hover:bg-accent hover:text-accent-foreground">
            <Bell className="h-5 w-5" />
            <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center">3</Badge>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" title="Settings" className="text-foreground hover:bg-accent hover:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground">
                <Settings className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 bg-popover">
              <DropdownMenuLabel>Settings &amp; Customization</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer hover:bg-accent focus:bg-accent" onClick={() => openDialog("School Profile")}>School Profile</DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer hover:bg-accent focus:bg-accent" onClick={() => openDialog("Grading Scale")}>Grading Scale</DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer hover:bg-accent focus:bg-accent" onClick={() => openDialog("Sessions & Terms")}>Sessions &amp; Terms</DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer hover:bg-accent focus:bg-accent" onClick={() => openDialog("Branding & Theme")}>Branding &amp; Theme</DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer hover:bg-accent focus:bg-accent" onClick={() => openDialog("Notification Preferences")}>Notification Preferences</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer hover:bg-accent focus:bg-accent" onClick={() => openDialog("User Profile")}>User Profile</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
