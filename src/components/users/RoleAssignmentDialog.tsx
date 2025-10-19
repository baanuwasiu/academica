import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { UserCog, AlertCircle } from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "Admin" | "Teacher" | "Bursar" | "HR" | "Principal";
  department: string;
  status: "Active" | "Inactive";
}

interface RoleAssignmentDialogProps {
  user: User | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const roles = [
  {
    value: "Principal",
    label: "Principal",
    description: "Full system access and oversight",
  },
  {
    value: "Admin",
    label: "Administrator",
    description: "Manage users, settings, and configurations",
  },
  {
    value: "Teacher",
    label: "Teacher",
    description: "Access to academic and student records",
  },
  {
    value: "Bursar",
    label: "Bursar",
    description: "Financial records and payment management",
  },
  {
    value: "HR",
    label: "Human Resources",
    description: "Staff management and personnel records",
  },
];

export function RoleAssignmentDialog({
  user,
  open,
  onOpenChange,
}: RoleAssignmentDialogProps) {
  const [selectedRole, setSelectedRole] = useState<string>("");
  const [status, setStatus] = useState<string>("Active");
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
      setSelectedRole(user.role);
      setStatus(user.status);
    }
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedRole) {
      toast({
        title: "Error",
        description: "Please select a role",
        variant: "destructive",
      });
      return;
    }

    // Mock submission
    toast({
      title: "Role Updated Successfully",
      description: `${user?.name}'s role has been updated to ${selectedRole}`,
    });

    onOpenChange(false);
  };

  if (!user) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserCog className="h-5 w-5" />
            Update User Role
          </DialogTitle>
          <DialogDescription>
            Assign or update the role for {user.name}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-6 py-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-base font-semibold">User Information</Label>
              </div>
              <div className="rounded-lg border p-4 space-y-2 bg-muted/30">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{user.name}</span>
                  <Badge variant="outline">{user.department}</Badge>
                </div>
                <div className="text-sm text-muted-foreground">{user.email}</div>
                <div className="text-sm text-muted-foreground">{user.phone}</div>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-base font-semibold">Current Role</Label>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-sm">
                  {user.role}
                </Badge>
              </div>
            </div>

            <div className="space-y-3">
              <Label htmlFor="role" className="text-base font-semibold">
                Assign New Role *
              </Label>
              <RadioGroup value={selectedRole} onValueChange={setSelectedRole}>
                {roles.map((role) => (
                  <div
                    key={role.value}
                    className="flex items-start space-x-3 space-y-0 rounded-md border p-4 hover:bg-accent transition-colors"
                  >
                    <RadioGroupItem value={role.value} id={role.value} />
                    <div className="flex-1">
                      <Label
                        htmlFor={role.value}
                        className="font-medium cursor-pointer"
                      >
                        {role.label}
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        {role.description}
                      </p>
                    </div>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label htmlFor="status" className="text-base font-semibold">
                Account Status
              </Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                Inactive users cannot access the system
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="hero">
              Update Role
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
