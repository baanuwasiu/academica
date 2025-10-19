import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserCog, Plus } from "lucide-react";

const Users = () => {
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

      <Card className="border-2">
        <CardHeader />
        <CardContent>
          <div className="text-center py-12">
            <UserCog className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              User Management Coming Soon
            </h3>
            <p className="text-muted-foreground">
              Staff profiles, role-based permissions, and access control features in Phase 2
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Users;
