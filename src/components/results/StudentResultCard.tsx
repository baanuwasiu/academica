import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Printer, X } from "lucide-react";

interface SubjectScore {
  subject: string;
  ca1: number;
  ca2: number;
  exam: number;
  total: number;
  grade: string;
  remark: string;
}

interface TermResult {
  term: string;
  totalScore: number;
  average: number;
  position: number;
}

interface StudentResultCardProps {
  student: {
    id: string;
    name: string;
    admissionNo: string;
    class: string;
    photo: string;
    gender: string;
    age: number;
  };
  term: string;
  session: string;
  subjects: SubjectScore[];
  previousTerms: TermResult[];
  teacherComment: string;
  principalComment: string;
  promotionStatus: "Promoted" | "Repeat";
  isPaid: boolean;
  onClose: () => void;
}

export const StudentResultCard = ({
  student,
  term,
  session,
  subjects,
  previousTerms,
  teacherComment,
  principalComment,
  promotionStatus,
  isPaid,
  onClose,
}: StudentResultCardProps) => {
  const totalScore = subjects.reduce((sum, subject) => sum + subject.total, 0);
  const averageScore = totalScore / subjects.length;
  const cumulativeAverage = previousTerms.length > 0
    ? (previousTerms.reduce((sum, t) => sum + t.average, 0) + averageScore) / (previousTerms.length + 1)
    : averageScore;

  const getGrade = (score: number) => {
    if (score >= 90) return "A1";
    if (score >= 80) return "B2";
    if (score >= 70) return "B3";
    if (score >= 60) return "C4";
    if (score >= 50) return "C5";
    if (score >= 40) return "D7";
    return "F9";
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 overflow-y-auto p-4">
      <div className="max-w-4xl mx-auto py-8">
        <div className="flex justify-end gap-2 mb-4 print:hidden">
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
          <Button variant="outline" size="icon" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        <Card className="shadow-xl print:shadow-none">
          {!isPaid && (
            <div className="bg-destructive/10 border-b border-destructive/20 p-4 print:hidden">
              <div className="flex items-center justify-center gap-2 text-destructive">
                <Badge variant="destructive" className="text-base px-4 py-2">
                  AWAITING PAYMENT
                </Badge>
                <p className="text-sm">This result is pending payment processing</p>
              </div>
            </div>
          )}

          <CardHeader className="text-center border-b">
            <div className="flex flex-col items-center gap-4">
              <div className="text-center">
                <h1 className="text-3xl font-bold text-primary mb-2">School Name</h1>
                <p className="text-sm text-muted-foreground">School Address Line 1, City, State</p>
                <p className="text-sm text-muted-foreground">Tel: +234 XXX XXX XXXX | Email: info@school.edu</p>
              </div>
              <div className="bg-primary/5 px-6 py-2 rounded-full">
                <h2 className="text-xl font-semibold text-primary">STUDENT REPORT CARD</h2>
              </div>
              <div className="flex justify-between items-center w-full">
                <div className="text-left space-y-1">
                  <p className="text-sm"><span className="font-semibold">Session:</span> {session}</p>
                  <p className="text-sm"><span className="font-semibold">Term:</span> {term}</p>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-sm"><span className="font-semibold">Class:</span> {student.class}</p>
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-6">
            {/* Student Information */}
            <div className="flex gap-6 mb-6 pb-6 border-b">
              <img
                src={student.photo}
                alt={student.name}
                className="w-32 h-32 rounded-lg object-cover border-2 border-primary/20"
              />
              <div className="flex-1 grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                <div>
                  <p className="text-muted-foreground">Student Name</p>
                  <p className="font-semibold">{student.name}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Admission Number</p>
                  <p className="font-semibold">{student.admissionNo}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Gender</p>
                  <p className="font-semibold">{student.gender}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Age</p>
                  <p className="font-semibold">{student.age} years</p>
                </div>
              </div>
            </div>

            {/* Subject Scores */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-primary mb-3">Academic Performance</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-primary/5">
                      <th className="border border-border p-2 text-left text-sm font-semibold">Subject</th>
                      <th className="border border-border p-2 text-center text-sm font-semibold">CA 1<br/>(20)</th>
                      <th className="border border-border p-2 text-center text-sm font-semibold">CA 2<br/>(20)</th>
                      <th className="border border-border p-2 text-center text-sm font-semibold">Exam<br/>(60)</th>
                      <th className="border border-border p-2 text-center text-sm font-semibold">Total<br/>(100)</th>
                      <th className="border border-border p-2 text-center text-sm font-semibold">Grade</th>
                      <th className="border border-border p-2 text-center text-sm font-semibold">Remark</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subjects.map((subject, index) => (
                      <tr key={index} className="hover:bg-accent/5">
                        <td className="border border-border p-2 text-sm">{subject.subject}</td>
                        <td className="border border-border p-2 text-center text-sm">{subject.ca1}</td>
                        <td className="border border-border p-2 text-center text-sm">{subject.ca2}</td>
                        <td className="border border-border p-2 text-center text-sm">{subject.exam}</td>
                        <td className="border border-border p-2 text-center text-sm font-semibold">{subject.total}</td>
                        <td className="border border-border p-2 text-center text-sm font-semibold">{subject.grade}</td>
                        <td className="border border-border p-2 text-center text-sm">{subject.remark}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Term Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 p-4 bg-primary/5 rounded-lg">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Total Score</p>
                <p className="text-2xl font-bold text-primary">{totalScore.toFixed(0)}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Average Score</p>
                <p className="text-2xl font-bold text-primary">{averageScore.toFixed(2)}%</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Grade</p>
                <p className="text-2xl font-bold text-primary">{getGrade(averageScore)}</p>
              </div>
            </div>

            {/* Cumulative Aggregate Section */}
            {previousTerms.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-primary mb-3">Cumulative Performance (Session Aggregate)</h3>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse mb-4">
                    <thead>
                      <tr className="bg-primary/5">
                        <th className="border border-border p-2 text-left text-sm font-semibold">Term</th>
                        <th className="border border-border p-2 text-center text-sm font-semibold">Total Score</th>
                        <th className="border border-border p-2 text-center text-sm font-semibold">Average (%)</th>
                        <th className="border border-border p-2 text-center text-sm font-semibold">Position</th>
                      </tr>
                    </thead>
                    <tbody>
                      {previousTerms.map((termResult, index) => (
                        <tr key={index}>
                          <td className="border border-border p-2 text-sm">{termResult.term}</td>
                          <td className="border border-border p-2 text-center text-sm">{termResult.totalScore}</td>
                          <td className="border border-border p-2 text-center text-sm">{termResult.average.toFixed(2)}%</td>
                          <td className="border border-border p-2 text-center text-sm">{termResult.position}</td>
                        </tr>
                      ))}
                      <tr className="bg-primary/10 font-semibold">
                        <td className="border border-border p-2 text-sm">Current Term</td>
                        <td className="border border-border p-2 text-center text-sm">{totalScore.toFixed(0)}</td>
                        <td className="border border-border p-2 text-center text-sm">{averageScore.toFixed(2)}%</td>
                        <td className="border border-border p-2 text-center text-sm">-</td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="p-4 bg-primary/5 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-semibold">Cumulative Average:</span>
                      <span className="text-xl font-bold text-primary">{cumulativeAverage.toFixed(2)}%</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <Separator className="my-6" />

            {/* Comments Section */}
            <div className="space-y-4 mb-6">
              <div>
                <h4 className="text-sm font-semibold text-muted-foreground mb-2">Class Teacher's Comment:</h4>
                <p className="text-sm bg-accent/5 p-3 rounded-md border">{teacherComment}</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-muted-foreground mb-2">Principal's Comment:</h4>
                <p className="text-sm bg-accent/5 p-3 rounded-md border">{principalComment}</p>
              </div>
            </div>

            {/* Promotion Status */}
            <div className="flex justify-between items-center pt-4 border-t">
              <div>
                <p className="text-sm text-muted-foreground">Promotion Status:</p>
                <Badge
                  variant={promotionStatus === "Promoted" ? "default" : "destructive"}
                  className="text-base mt-1 px-4 py-1"
                >
                  {promotionStatus}
                </Badge>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Next Term Begins:</p>
                <p className="text-sm font-semibold">January 8, 2025</p>
              </div>
            </div>

            {/* Signatures */}
            <div className="grid grid-cols-2 gap-8 mt-8 pt-6 border-t">
              <div className="text-center">
                <div className="border-t-2 border-foreground/20 pt-2 mt-12">
                  <p className="text-sm font-semibold">Class Teacher's Signature</p>
                </div>
              </div>
              <div className="text-center">
                <div className="border-t-2 border-foreground/20 pt-2 mt-12">
                  <p className="text-sm font-semibold">Principal's Signature</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .fixed.inset-0 * {
            visibility: visible;
          }
          .fixed.inset-0 {
            position: static;
            background: white;
          }
          button {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};
