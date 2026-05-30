import { useMemo, useState } from "react";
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { StudentRegistrationDialog } from "@/components/StudentRegistrationDialog";
import {
  StudentEditDialog,
  type StudentRecord,
} from "@/components/StudentEditDialog";
import { toast } from "@/hooks/use-toast";

const initialStudents: StudentRecord[] = [
  { id: "STU001", name: "Adebayo Johnson", class: "Basic 1", status: "Active", admissionNo: "ADM/2024/001", gender: "Male", photo: "https://i.pravatar.cc/120?img=12", dateOfBirth: "2016-03-12", parentName: "Mr. Tunde Johnson", parentPhone: "08031234567", parentEmail: "tunde@example.com", address: "12 Allen Avenue, Ikeja, Lagos", previousSchool: "Sunrise Nursery", feeStructure: "basic-standard" },
  { id: "STU002", name: "Chioma Okafor", class: "Basic 2", status: "Active", admissionNo: "ADM/2024/002", gender: "Female", photo: "https://i.pravatar.cc/120?img=47", dateOfBirth: "2015-07-22", parentName: "Mrs. Ada Okafor", parentPhone: "08051122334", parentEmail: "ada@example.com", address: "5 Independence Layout, Enugu", previousSchool: "Little Stars Academy", feeStructure: "basic-premium" },
  { id: "STU003", name: "Ibrahim Musa", class: "Basic 1", status: "Active", admissionNo: "ADM/2024/003", gender: "Male", photo: "https://i.pravatar.cc/120?img=15", dateOfBirth: "2016-11-02", parentName: "Alh. Musa Bello", parentPhone: "08099887766", parentEmail: "musa@example.com", address: "House 4, Wuse Zone 2, Abuja", previousSchool: "—", feeStructure: "basic-standard" },
  { id: "STU004", name: "Blessing Eze", class: "Basic 3", status: "Inactive", admissionNo: "ADM/2024/004", gender: "Female", photo: "https://i.pravatar.cc/120?img=49", dateOfBirth: "2014-01-18", parentName: "Mr. Chuka Eze", parentPhone: "08077665544", parentEmail: "chuka@example.com", address: "21 Aba Road, Port Harcourt", previousSchool: "Hope Primary", feeStructure: "junior-standard" },
  { id: "STU005", name: "Oluwaseun Adeyemi", class: "Basic 2", status: "Active", admissionNo: "ADM/2024/005", gender: "Male", photo: "https://i.pravatar.cc/120?img=33", dateOfBirth: "2015-09-09", parentName: "Mrs. Bisi Adeyemi", parentPhone: "08066554433", parentEmail: "bisi@example.com", address: "7 Bodija Estate, Ibadan", previousSchool: "Sunshine School", feeStructure: "basic-premium" },
  { id: "STU006", name: "Fatima Abubakar", class: "Basic 1", status: "Active", admissionNo: "ADM/2024/006", gender: "Female", photo: "https://i.pravatar.cc/120?img=44", dateOfBirth: "2016-05-30", parentName: "Mal. Abubakar Sani", parentPhone: "08055443322", parentEmail: "sani@example.com", address: "Plot 9, Nasarawa GRA, Kano", previousSchool: "—", feeStructure: "basic-standard" },
  { id: "STU007", name: "Emeka Nwosu", class: "Basic 4", status: "Active", admissionNo: "ADM/2024/007", gender: "Male", photo: "https://i.pravatar.cc/120?img=8", dateOfBirth: "2013-08-14", parentName: "Mr. Obi Nwosu", parentPhone: "08044332211", parentEmail: "obi@example.com", address: "3 New Haven, Enugu", previousSchool: "Grace Academy", feeStructure: "junior-standard" },
  { id: "STU008", name: "Aisha Lawal", class: "Basic 5", status: "Active", admissionNo: "ADM/2024/008", gender: "Female", photo: "https://i.pravatar.cc/120?img=20", dateOfBirth: "2012-12-01", parentName: "Mrs. Hauwa Lawal", parentPhone: "08033221100", parentEmail: "hauwa@example.com", address: "10 Ahmadu Bello Way, Kaduna", previousSchool: "Bright Kids", feeStructure: "junior-premium" },
  { id: "STU009", name: "David Okonkwo", class: "Basic 3", status: "Active", admissionNo: "ADM/2024/009", gender: "Male", photo: "https://i.pravatar.cc/120?img=11", dateOfBirth: "2014-04-04", parentName: "Mr. Paul Okonkwo", parentPhone: "08022110099", parentEmail: "paul@example.com", address: "44 GRA Phase 1, Asaba", previousSchool: "Tiny Tots", feeStructure: "basic-premium" },
  { id: "STU010", name: "Zainab Yusuf", class: "Basic 2", status: "Active", admissionNo: "ADM/2024/010", gender: "Female", photo: "https://i.pravatar.cc/120?img=25", dateOfBirth: "2015-02-19", parentName: "Mrs. Halima Yusuf", parentPhone: "08011009988", parentEmail: "halima@example.com", address: "15 Garki II, Abuja", previousSchool: "Cradle School", feeStructure: "basic-standard" },
  { id: "STU011", name: "Samuel Akpan", class: "Basic 6", status: "Inactive", admissionNo: "ADM/2024/011", gender: "Male", photo: "https://i.pravatar.cc/120?img=52", dateOfBirth: "2011-10-23", parentName: "Mr. Effiong Akpan", parentPhone: "08099001122", parentEmail: "effiong@example.com", address: "9 Ewet Housing, Uyo", previousSchool: "Royal Academy", feeStructure: "junior-premium" },
  { id: "STU012", name: "Grace Adeoye", class: "Basic 4", status: "Active", admissionNo: "ADM/2024/012", gender: "Female", photo: "https://i.pravatar.cc/120?img=29", dateOfBirth: "2013-06-07", parentName: "Mrs. Funke Adeoye", parentPhone: "08088002233", parentEmail: "funke@example.com", address: "2 Lekki Phase 1, Lagos", previousSchool: "Stepping Stones", feeStructure: "junior-standard" },
];

const PAGE_SIZE = 8;

const Students = () => {
  const [students, setStudents] = useState<StudentRecord[]>(initialStudents);
  const [searchQuery, setSearchQuery] = useState("");
  const [classFilter, setClassFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<StudentRecord | null>(null);
  const [page, setPage] = useState(1);

  const filteredStudents = useMemo(
    () =>
      students.filter((student) => {
        const matchesSearch =
          student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          student.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
          student.admissionNo.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesClass = classFilter === "all" || student.class === classFilter;
        const matchesStatus = statusFilter === "all" || student.status === statusFilter;
        return matchesSearch && matchesClass && matchesStatus;
      }),
    [students, searchQuery, classFilter, statusFilter]
  );

  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filteredStudents.slice(startIndex, startIndex + PAGE_SIZE);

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

  const initialsOf = (name: string) =>
    name.split(" ").map((n) => n[0]).slice(0, 2).join("");

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Enrollment</h2>
          <p className="text-muted-foreground mt-1">
            Manage student admission records, profiles and account status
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
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
              />
            </div>
            <div className="flex gap-2">
              <Select value={classFilter} onValueChange={(v) => { setClassFilter(v); setPage(1); }}>
                <SelectTrigger className="w-[150px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Class" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Classes</SelectItem>
                  <SelectItem value="Basic 1">Basic 1</SelectItem>
                  <SelectItem value="Basic 2">Basic 2</SelectItem>
                  <SelectItem value="Basic 3">Basic 3</SelectItem>
                  <SelectItem value="Basic 4">Basic 4</SelectItem>
                  <SelectItem value="Basic 5">Basic 5</SelectItem>
                  <SelectItem value="Basic 6">Basic 6</SelectItem>
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(1); }}>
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
                  <TableHead className="w-[60px]">S/N</TableHead>
                  <TableHead className="w-[70px]">Photo</TableHead>
                  <TableHead>Admission No.</TableHead>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Class</TableHead>
                  <TableHead>Gender</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pageItems.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-8">
                      <p className="text-muted-foreground">
                        No students found matching your criteria
                      </p>
                    </TableCell>
                  </TableRow>
                ) : (
                  pageItems.map((student, idx) => (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium text-muted-foreground">
                        {startIndex + idx + 1}
                      </TableCell>
                      <TableCell>
                        <Avatar className="h-10 w-10 border-2 border-primary/30">
                          {student.photo && <AvatarImage src={student.photo} alt={student.name} />}
                          <AvatarFallback className="bg-primary/15 text-primary text-xs font-semibold">
                            {initialsOf(student.name)}
                          </AvatarFallback>
                        </Avatar>
                      </TableCell>
                      <TableCell className="font-medium">{student.admissionNo}</TableCell>
                      <TableCell>{student.name}</TableCell>
                      <TableCell>{student.class}</TableCell>
                      <TableCell>{student.gender}</TableCell>
                      <TableCell className="text-muted-foreground">{student.parentPhone ?? "—"}</TableCell>
                      <TableCell>
                        <Badge variant={student.status === "Active" ? "default" : "secondary"}>
                          {student.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button variant="ghost" size="sm" onClick={() => setEditTarget(student)}>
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
                                <Pencil className="w-4 h-4 mr-2" /> View / Edit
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

          {filteredStudents.length > 0 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4">
              <p className="text-sm text-muted-foreground">
                Showing {startIndex + 1}–{Math.min(startIndex + PAGE_SIZE, filteredStudents.length)} of {filteredStudents.length} students
              </p>
              <Pagination className="mx-0 w-auto justify-end">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href="#"
                      onClick={(e) => { e.preventDefault(); setPage((p) => Math.max(1, p - 1)); }}
                      className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
                    />
                  </PaginationItem>
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <PaginationItem key={i}>
                      <PaginationLink
                        href="#"
                        isActive={currentPage === i + 1}
                        onClick={(e) => { e.preventDefault(); setPage(i + 1); }}
                      >
                        {i + 1}
                      </PaginationLink>
                    </PaginationItem>
                  ))}
                  <PaginationItem>
                    <PaginationNext
                      href="#"
                      onClick={(e) => { e.preventDefault(); setPage((p) => Math.min(totalPages, p + 1)); }}
                      className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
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
