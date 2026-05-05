import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/hooks/use-toast";

export interface StudentRecord {
  id: string;
  name: string;
  class: string;
  status: "Active" | "Inactive";
  admissionNo: string;
  gender: "Male" | "Female";
}

interface StudentEditDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  student: StudentRecord | null;
  onSave: (updated: StudentRecord) => void;
}

export function StudentEditDialog({
  open,
  onOpenChange,
  student,
  onSave,
}: StudentEditDialogProps) {
  const [form, setForm] = useState<StudentRecord | null>(student);

  useEffect(() => setForm(student), [student]);

  if (!form) return null;

  const handleSave = () => {
    onSave(form);
    toast({
      title: "Student Updated",
      description: `${form.name}'s record has been updated successfully.`,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Student</DialogTitle>
          <DialogDescription>
            Update record details and activation status.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label>Full Name</Label>
            <Input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Admission No.</Label>
              <Input
                value={form.admissionNo}
                onChange={(e) =>
                  setForm({ ...form, admissionNo: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label>Class</Label>
              <Select
                value={form.class}
                onValueChange={(v) => setForm({ ...form, class: v })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["Basic 1", "Basic 2", "Basic 3", "Basic 4", "Basic 5", "Basic 6"].map(
                    (c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    )
                  )}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Gender</Label>
            <Select
              value={form.gender}
              onValueChange={(v: "Male" | "Female") =>
                setForm({ ...form, gender: v })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between rounded-lg border p-4">
            <div>
              <Label className="text-base">Account Status</Label>
              <p className="text-sm text-muted-foreground">
                {form.status === "Active"
                  ? "Student is currently active"
                  : "Student is deactivated"}
              </p>
            </div>
            <Switch
              checked={form.status === "Active"}
              onCheckedChange={(checked) =>
                setForm({ ...form, status: checked ? "Active" : "Inactive" })
              }
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="hero" onClick={handleSave}>
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
