import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FileText, Download, Eye } from "lucide-react";
import { StudentResultCard } from "@/components/results/StudentResultCard";

interface Result {
  id: string;
  childName: string;
  term: string;
  session: string;
  class: string;
  average: number;
  position: string;
  totalStudents: number;
  attendance: string;
  status: "Published" | "Pending";
}

const mockResults: Result[] = [
  {
    id: "1",
    childName: "Chinedu Okafor",
    term: "First Term",
    session: "2024/2025",
    class: "JSS 2A",
    average: 78.5,
    position: "3rd",
    totalStudents: 45,
    attendance: "95%",
    status: "Published",
  },
  {
    id: "2",
    childName: "Chinedu Okafor",
    term: "Third Term",
    session: "2023/2024",
    class: "JSS 1A",
    average: 82.3,
    position: "2nd",
    totalStudents: 42,
    attendance: "98%",
    status: "Published",
  },
  {
    id: "3",
    childName: "Amina Okafor",
    term: "First Term",
    session: "2024/2025",
    class: "Primary 5B",
    average: 85.2,
    position: "2nd",
    totalStudents: 38,
    attendance: "98%",
    status: "Published",
  },
  {
    id: "4",
    childName: "Amina Okafor",
    term: "Third Term",
    session: "2023/2024",
    class: "Primary 4B",
    average: 88.7,
    position: "1st",
    totalStudents: 36,
    attendance: "100%",
    status: "Published",
  },
];

const Results = () => {
  const [selectedChild, setSelectedChild] = useState<string>("all");
  const [selectedTerm, setSelectedTerm] = useState<string>("all");
  const [viewingResult, setViewingResult] = useState<Result | null>(null);

  const children = Array.from(new Set(mockResults.map((r) => r.childName)));

  const filteredResults = mockResults.filter((result) => {
    const matchesChild = selectedChild === "all" || result.childName === selectedChild;
    const matchesTerm = selectedTerm === "all" || result.term === selectedTerm;
    return matchesChild && matchesTerm;
  });

  // Mock data for result details
  const mockSubjects = [
    { subject: "Mathematics", ca1: 18, ca2: 17, exam: 55, total: 90, grade: "A1", remark: "Excellent" },
    { subject: "English Language", ca1: 16, ca2: 18, exam: 50, total: 84, grade: "B2", remark: "Very Good" },
    { subject: "Physics", ca1: 15, ca2: 16, exam: 48, total: 79, grade: "B2", remark: "Good" },
    { subject: "Chemistry", ca1: 17, ca2: 15, exam: 45, total: 77, grade: "B3", remark: "Good" },
    { subject: "Biology", ca1: 16, ca2: 17, exam: 47, total: 80, grade: "B2", remark: "Very Good" },
  ];

  const mockPreviousTerms = [
    { term: "Third Term 2023/2024", totalScore: 410, average: 82.0, position: 2 },
  ];

  if (viewingResult) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={() => setViewingResult(null)}>
            ← Back to Results
          </Button>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Result Details</h2>
            <p className="text-sm text-muted-foreground">
              {viewingResult.childName} - {viewingResult.term} {viewingResult.session}
            </p>
          </div>
        </div>

        <StudentResultCard
          student={{
            id: viewingResult.id,
            name: viewingResult.childName,
            admissionNo: "BFA/2023/001",
            class: viewingResult.class,
            photo: "/src/assets/student-1.jpg",
            gender: "Male",
            age: 13,
          }}
          term={viewingResult.term}
          session={viewingResult.session}
          subjects={mockSubjects}
          previousTerms={mockPreviousTerms}
          teacherComment="Chinedu is a diligent student who shows great potential in the sciences. He should continue to work on his communication skills."
          principalComment="Good performance overall. Keep up the excellent work and maintain your positive attitude towards learning."
          promotionStatus="Promoted"
          isPaid={true}
          onClose={() => setViewingResult(null)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Academic Results</h2>
        <p className="text-muted-foreground mt-1">
          View and download your children's term reports
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Select Child</label>
              <Select value={selectedChild} onValueChange={setSelectedChild}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Children</SelectItem>
                  {children.map((child) => (
                    <SelectItem key={child} value={child}>
                      {child}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Select Term</label>
              <Select value={selectedTerm} onValueChange={setSelectedTerm}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Terms</SelectItem>
                  <SelectItem value="First Term">First Term</SelectItem>
                  <SelectItem value="Second Term">Second Term</SelectItem>
                  <SelectItem value="Third Term">Third Term</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results List */}
      <div className="space-y-4">
        {filteredResults.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No results found</p>
            </CardContent>
          </Card>
        ) : (
          filteredResults.map((result) => (
            <Card key={result.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="py-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold">{result.childName}</h3>
                        <p className="text-sm text-muted-foreground">
                          {result.term} {result.session} • {result.class}
                        </p>
                      </div>
                      <Badge variant={result.status === "Published" ? "default" : "secondary"}>
                        {result.status}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                      <div>
                        <p className="text-xs text-muted-foreground">Average</p>
                        <p className="text-lg font-bold text-primary">{result.average}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Position</p>
                        <p className="text-lg font-bold">{result.position}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Class Size</p>
                        <p className="text-lg font-bold">{result.totalStudents}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Attendance</p>
                        <p className="text-lg font-bold text-green-600">{result.attendance}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 lg:w-48">
                    <Button
                      variant="default"
                      className="gap-2 w-full"
                      onClick={() => setViewingResult(result)}
                    >
                      <Eye className="h-4 w-4" />
                      View Details
                    </Button>
                    <Button variant="outline" className="gap-2 w-full">
                      <Download className="h-4 w-4" />
                      Download PDF
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default Results;
