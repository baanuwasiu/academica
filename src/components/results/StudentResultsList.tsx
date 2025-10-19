import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StudentResultCard } from "./StudentResultCard";
import { Eye, Search } from "lucide-react";

interface Student {
  id: string;
  name: string;
  admissionNo: string;
  class: string;
  photo: string;
  gender: string;
  age: number;
  isPaid: boolean;
}

interface StudentResultsListProps {
  classId: string;
  termId: string;
  className: string;
  term: string;
}

export const StudentResultsList = ({ classId, termId, className, term }: StudentResultsListProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  // Mock students data
  const mockStudents: Student[] = [
    {
      id: "1",
      name: "Adewale Johnson",
      admissionNo: "SCH/2023/001",
      class: className,
      photo: "/placeholder.svg",
      gender: "Male",
      age: 14,
      isPaid: true,
    },
    {
      id: "2",
      name: "Chiamaka Okonkwo",
      admissionNo: "SCH/2023/002",
      class: className,
      photo: "/placeholder.svg",
      gender: "Female",
      age: 13,
      isPaid: false,
    },
    {
      id: "3",
      name: "Ibrahim Mohammed",
      admissionNo: "SCH/2023/003",
      class: className,
      photo: "/placeholder.svg",
      gender: "Male",
      age: 14,
      isPaid: true,
    },
    {
      id: "4",
      name: "Blessing Eze",
      admissionNo: "SCH/2023/004",
      class: className,
      photo: "/placeholder.svg",
      gender: "Female",
      age: 13,
      isPaid: true,
    },
    {
      id: "5",
      name: "Michael Okafor",
      admissionNo: "SCH/2023/005",
      class: className,
      photo: "/placeholder.svg",
      gender: "Male",
      age: 15,
      isPaid: false,
    },
  ];

  // Mock results data generator
  const generateMockResults = (studentId: string, isPaid: boolean) => {
    const subjects = [
      { subject: "Mathematics", ca1: 18, ca2: 17, exam: 54, total: 89, grade: "A1", remark: "Excellent" },
      { subject: "English Language", ca1: 16, ca2: 18, exam: 50, total: 84, grade: "B2", remark: "Very Good" },
      { subject: "Biology", ca1: 19, ca2: 19, exam: 55, total: 93, grade: "A1", remark: "Excellent" },
      { subject: "Chemistry", ca1: 17, ca2: 16, exam: 48, total: 81, grade: "B2", remark: "Very Good" },
      { subject: "Physics", ca1: 15, ca2: 17, exam: 52, total: 84, grade: "B2", remark: "Very Good" },
      { subject: "Economics", ca1: 18, ca2: 18, exam: 49, total: 85, grade: "B2", remark: "Very Good" },
      { subject: "Government", ca1: 19, ca2: 18, exam: 53, total: 90, grade: "A1", remark: "Excellent" },
      { subject: "Literature", ca1: 16, ca2: 17, exam: 47, total: 80, grade: "B2", remark: "Very Good" },
    ];

    const previousTerms = [
      { term: "First Term", totalScore: 672, average: 84.0, position: 3 },
      { term: "Second Term", totalScore: 680, average: 85.0, position: 2 },
    ];

    return {
      subjects,
      previousTerms,
      teacherComment: "An outstanding student with excellent performance across all subjects. Shows great dedication and commitment to studies.",
      principalComment: "Commendable performance. Keep up the excellent work and continue to strive for excellence in all endeavors.",
      promotionStatus: "Promoted" as const,
    };
  };

  const filteredStudents = mockStudents.filter(
    (student) =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.admissionNo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleViewResult = (student: Student) => {
    setSelectedStudent(student);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Student Results</CardTitle>
          <CardDescription>
            View individual student report cards for {className} - {term}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search by student name or admission number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Admission No.</TableHead>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Gender</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.admissionNo}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{student.gender}</TableCell>
                    <TableCell>
                      <Badge variant={student.isPaid ? "default" : "destructive"}>
                        {student.isPaid ? "Paid" : "Awaiting Payment"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewResult(student)}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View Results
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {selectedStudent && (
        <StudentResultCard
          student={selectedStudent}
          term={term}
          session="2024/2025"
          {...generateMockResults(selectedStudent.id, selectedStudent.isPaid)}
          isPaid={selectedStudent.isPaid}
          onClose={() => setSelectedStudent(null)}
        />
      )}
    </>
  );
};
