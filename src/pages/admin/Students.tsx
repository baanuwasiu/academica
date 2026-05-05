import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Search, Filter, Pencil, Power, MoreHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { StudentRegistrationDialog } from "@/components/StudentRegistrationDialog";
import {
  StudentEditDialog,
  type StudentRecord,
} from "@/components/StudentEditDialog";
import { toast } from "@/hooks/use-toast";

const initialStudents: StudentRecord[] = [
  { id: "STU001", name: "Adebayo Johnson", class: "Basic 1", status: "Active", admissionNo: "ADM/2024/001", gender: "Male" },
  { id: "STU002", name: "Chioma Okafor", class: "Basic 2", status: "Active", admissionNo: "ADM/2024/002", gender: "Female" },
  { id: "STU003", name: "Ibrahim Musa", class: "Basic 1", status: "Active", admissionNo: "ADM/2024/003", gender: "Male" },
  { id: "STU004", name: "Blessing Eze", class: "Basic 3", status: "Inactive", admissionNo: "ADM/2024/004", gender: "Female" },
  { id: "STU005", name: "Oluwaseun Adeyemi", class: "Basic 2", status: "Active", admissionNo: "ADM/2024/005", gender: "Male" },
  { id: "STU006", name: "Fatima Abubakar", class: "Basic 1", status: "Active", admissionNo: "ADM/2024/006", gender: "Female" },
];

const Students = () => {
  const [students, setStudents] = useState<StudentRecord[]>(initialStudents);
  const [searchQuery, setSearchQuery] = useState("");
  const [classFilter, setClassFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<StudentRecord | null>(null);

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.admissionNo.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClass = classFilter === "all" || student.class === classFilter;
    const matchesStatus = statusFilter === "all" || student.status === statusFilter;
    return matchesSearch && matchesClass && matchesStatus;
  });

  const handleSave = (updated: StudentRecord) => {
    setStudents((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
  };

  const toggleStatus = (student: StudentRecord) => {
    const newStatus = student.status === "Active" ? "Inactive" : "Active";
    setStudents((prev) =>
      prev.map((s) => (s.id === student.id ? { ...s, status: newStatus } : s))
    );
    toast({
      title: `Student ${newStatus === "Active" ? "Activated" : "Deactivated"}`,
      description: `${student.name} is now ${newStatus.toLowerCase()}.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Students Management</h2>
          <p className="text-muted-foreground mt-1">
            Manage student records, enrollment, and profiles
          </p>
        </div>
        <Button variant="hero" className="gap-2" onClick={() => setIsDialogOpen(true)}>
          <Plus className="w-4 h-4" />
          Add Student
        </Button>
      </div>

      <Card className="border-2">
        <CardHeader>
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search students by name, ID, or admission number..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Select value={classFilter} onValueChange={setClassFilter}>
                <SelectTrigger className="w-[150px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Class" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Classes</SelectItem>
                  <SelectItem value="Basic 1">Basic 1</SelectItem>
                  <SelectItem value="Basic 2">Basic 2</SelectItem>
                  <SelectItem value="Basic 3">Basic 3</SelectItem>
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Admission No.</TableHead>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Class</TableHead>
                  <TableHead>Gender</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8">
                      <p className="text-muted-foreground">
                        No students found matching your criteria
                      </p>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredStudents.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium">{student.admissionNo}</TableCell>
                      <TableCell>{student.name}</TableCell>
                      <TableCell>{student.id}</TableCell>
                      <TableCell>{student.class}</TableCell>
                      <TableCell>{student.gender}</TableCell>
                      <TableCell>
                        <Badge variant={student.status === "Active" ? "default" : "secondary"}>
                          {student.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setEditTarget(student)}
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => setEditTarget(student)}>
                                <Pencil className="w-4 h-4 mr-2" /> Edit Details
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem onClick={() => toggleStatus(student)}>
                                <Power className="w-4 h-4 mr-2" />
                                {student.status === "Active" ? "Deactivate" : "Activate"}
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <StudentRegistrationDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
      <StudentEditDialog
        open={!!editTarget}
        onOpenChange={(o) => !o && setEditTarget(null)}
        student={editTarget}
        onSave={handleSave}
      />
    </div>
  );
};

export default Students;
