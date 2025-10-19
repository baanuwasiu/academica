import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { UserList } from "@/components/users/UserList";
import { RoleAssignmentDialog } from "@/components/users/RoleAssignmentDialog";

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "Admin" | "Teacher" | "Bursar" | "HR" | "Principal";
  department: string;
  status: "Active" | "Inactive";
}

const Users = () => {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleEditRole = (user: User) => {
    setSelectedUser(user);
    setDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Users & Roles</h2>
          <p className="text-muted-foreground mt-1">Manage staff members, permissions, and access control</p>
        </div>
        <Button variant="hero" className="gap-2">
          <Plus className="w-4 h-4" />
          Add User
        </Button>
      </div>

      <UserList onEditRole={handleEditRole} />

      <RoleAssignmentDialog
        user={selectedUser}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </div>
  );
};

export default Users;
