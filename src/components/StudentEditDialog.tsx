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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Upload, User, BookOpen, Wallet, Phone } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export interface StudentRecord {
  id: string;
  name: string;
  class: string;
  status: "Active" | "Inactive";
  admissionNo: string;
  gender: "Male" | "Female";
  photo?: string;
  dateOfBirth?: string;
  parentName?: string;
  parentPhone?: string;
  parentEmail?: string;
  address?: string;
  previousSchool?: string;
  feeStructure?: string;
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

  const update = <K extends keyof StudentRecord>(key: K, value: StudentRecord[K]) =>
    setForm({ ...form, [key]: value });

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => update("photo", reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    onSave(form);
    toast({
      title: "Student Updated",
      description: `${form.name}'s record has been updated successfully.`,
    });
    onOpenChange(false);
  };

  const initials = form.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Student Record</DialogTitle>
          <DialogDescription>
            View and update all enrollment details for this student.
          </DialogDescription>
        </DialogHeader>

        {/* Header card with photo */}
        <div className="flex items-center gap-4 rounded-lg border bg-muted/30 p-4">
          <Avatar className="h-20 w-20 border-2 border-primary/30">
            {form.photo && <AvatarImage src={form.photo} alt={form.name} />}
            <AvatarFallback className="bg-primary/15 text-primary font-semibold text-lg">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-lg font-semibold">{form.name || "—"}</p>
            <p className="text-sm text-muted-foreground">
              {form.admissionNo} · {form.class}
            </p>
            <label className="mt-2 inline-flex cursor-pointer items-center gap-2 text-xs text-primary hover:underline">
              <Upload className="h-3 w-3" />
              Change photo
              <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
            </label>
          </div>
          <div className="flex items-center gap-2 rounded-md border bg-background px-3 py-2">
            <Switch
              checked={form.status === "Active"}
              onCheckedChange={(c) => update("status", c ? "Active" : "Inactive")}
            />
            <span className="text-sm font-medium">{form.status}</span>
          </div>
        </div>

        <Tabs defaultValue="personal" className="mt-2">
          <TabsList className="grid w-full grid-cols-4 bg-primary/10">
            <TabsTrigger value="personal" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <User className="h-4 w-4" /> <span className="hidden sm:inline">Personal</span>
            </TabsTrigger>
            <TabsTrigger value="contact" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Phone className="h-4 w-4" /> <span className="hidden sm:inline">Contact</span>
            </TabsTrigger>
            <TabsTrigger value="academic" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <BookOpen className="h-4 w-4" /> <span className="hidden sm:inline">Academic</span>
            </TabsTrigger>
            <TabsTrigger value="financial" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Wallet className="h-4 w-4" /> <span className="hidden sm:inline">Financial</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="personal" className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input value={form.name} onChange={(e) => update("name", e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Admission No.</Label>
                <Input value={form.admissionNo} onChange={(e) => update("admissionNo", e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Date of Birth</Label>
                <Input
                  type="date"
                  value={form.dateOfBirth ?? ""}
                  onChange={(e) => update("dateOfBirth", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Gender</Label>
                <Select value={form.gender} onValueChange={(v: "Male" | "Female") => update("gender", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Class</Label>
                <Select value={form.class} onValueChange={(v) => update("class", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["Basic 1","Basic 2","Basic 3","Basic 4","Basic 5","Basic 6"].map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="contact" className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Parent / Guardian Name</Label>
              <Input value={form.parentName ?? ""} onChange={(e) => update("parentName", e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Phone Number</Label>
                <Input value={form.parentPhone ?? ""} onChange={(e) => update("parentPhone", e.target.value)} placeholder="08012345678" />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" value={form.parentEmail ?? ""} onChange={(e) => update("parentEmail", e.target.value)} placeholder="parent@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Home Address</Label>
              <Input value={form.address ?? ""} onChange={(e) => update("address", e.target.value)} />
            </div>
          </TabsContent>

          <TabsContent value="academic" className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Class</Label>
              <Select value={form.class} onValueChange={(v) => update("class", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["Basic 1","Basic 2","Basic 3","Basic 4","Basic 5","Basic 6"].map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Previous School</Label>
              <Input value={form.previousSchool ?? ""} onChange={(e) => update("previousSchool", e.target.value)} />
            </div>
          </TabsContent>

          <TabsContent value="financial" className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Fee Structure</Label>
              <Select value={form.feeStructure ?? ""} onValueChange={(v) => update("feeStructure", v)}>
                <SelectTrigger><SelectValue placeholder="Select fee structure" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="basic-standard">Basic Standard - ₦150,000/term</SelectItem>
                  <SelectItem value="basic-premium">Basic Premium - ₦250,000/term</SelectItem>
                  <SelectItem value="junior-standard">Junior Standard - ₦200,000/term</SelectItem>
                  <SelectItem value="junior-premium">Junior Premium - ₦300,000/term</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button variant="hero" onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
