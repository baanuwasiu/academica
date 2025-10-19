import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Save, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface ResultEntryGridProps {
  classId: string;
  termId: string;
  className: string;
  term: string;
}

interface Score {
  midTerm: string;
  exam: string;
}

interface StudentScores {
  [subjectId: string]: Score;
}

interface AllScores {
  [studentId: string]: StudentScores;
}

export function ResultEntryGrid({ classId, termId, className, term }: ResultEntryGridProps) {
  const { toast } = useToast();

  // Mock students data
  const students = [
    { id: "1", name: "Adebayo Johnson", admissionNo: "BFA2024001" },
    { id: "2", name: "Chioma Okonkwo", admissionNo: "BFA2024002" },
    { id: "3", name: "Emmanuel Nwosu", admissionNo: "BFA2024003" },
    { id: "4", name: "Fatima Ibrahim", admissionNo: "BFA2024004" },
    { id: "5", name: "Grace Adeleke", admissionNo: "BFA2024005" },
  ];

  // Mock subjects for the selected class
  const subjects = [
    { id: "1", name: "Mathematics", code: "MTH" },
    { id: "2", name: "English Language", code: "ENG" },
    { id: "3", name: "Basic Science", code: "BSC" },
    { id: "4", name: "Social Studies", code: "SST" },
  ];

  const [scores, setScores] = useState<AllScores>({});
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateScore = (value: string): { isValid: boolean; error?: string } => {
    if (value === "") return { isValid: true };
    
    const numValue = parseFloat(value);
    
    if (isNaN(numValue)) {
      return { isValid: false, error: "Must be a number" };
    }
    
    if (numValue < 0) {
      return { isValid: false, error: "Cannot be negative" };
    }
    
    if (numValue > 100) {
      return { isValid: false, error: "Cannot exceed 100" };
    }
    
    return { isValid: true };
  };

  const handleScoreChange = (
    studentId: string,
    subjectId: string,
    scoreType: "midTerm" | "exam",
    value: string
  ) => {
    const errorKey = `${studentId}-${subjectId}-${scoreType}`;
    const validation = validateScore(value);

    // Update errors
    if (!validation.isValid) {
      setErrors(prev => ({ ...prev, [errorKey]: validation.error! }));
    } else {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[errorKey];
        return newErrors;
      });
    }

    // Update scores
    setScores(prev => ({
      ...prev,
      [studentId]: {
        ...(prev[studentId] || {}),
        [subjectId]: {
          ...(prev[studentId]?.[subjectId] || { midTerm: "", exam: "" }),
          [scoreType]: value,
        },
      },
    }));
  };

  const getScore = (studentId: string, subjectId: string, scoreType: "midTerm" | "exam"): string => {
    return scores[studentId]?.[subjectId]?.[scoreType] || "";
  };

  const hasError = (studentId: string, subjectId: string, scoreType: "midTerm" | "exam"): boolean => {
    const errorKey = `${studentId}-${subjectId}-${scoreType}`;
    return !!errors[errorKey];
  };

  const calculateTotal = (studentId: string, subjectId: string): number => {
    const midTerm = parseFloat(getScore(studentId, subjectId, "midTerm")) || 0;
    const exam = parseFloat(getScore(studentId, subjectId, "exam")) || 0;
    return midTerm + exam;
  };

  const handleSave = () => {
    if (Object.keys(errors).length > 0) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Please fix all validation errors before saving.",
      });
      return;
    }

    toast({
      title: "Results Saved",
      description: `Results for ${className} - ${term} have been saved successfully.`,
    });
  };

  const hasAnyErrors = Object.keys(errors).length > 0;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Score Entry Grid</CardTitle>
            <CardDescription>
              {className} - {term}
            </CardDescription>
          </div>
          <Button onClick={handleSave} disabled={hasAnyErrors}>
            <Save className="w-4 h-4 mr-2" />
            Save Results
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {hasAnyErrors && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Please correct the validation errors highlighted in red before saving.
            </AlertDescription>
          </Alert>
        )}

        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[200px] sticky left-0 bg-background z-10">Student</TableHead>
                <TableHead className="w-[120px] sticky left-[200px] bg-background z-10">Admission No</TableHead>
                {subjects.map((subject) => (
                  <TableHead key={subject.id} colSpan={3} className="text-center border-l">
                    <div className="font-semibold">{subject.name}</div>
                    <div className="text-xs text-muted-foreground font-normal">({subject.code})</div>
                  </TableHead>
                ))}
              </TableRow>
              <TableRow>
                <TableHead className="sticky left-0 bg-background z-10"></TableHead>
                <TableHead className="sticky left-[200px] bg-background z-10"></TableHead>
                {subjects.map((subject) => (
                  <>
                    <TableHead key={`${subject.id}-mid`} className="text-center text-xs border-l">
                      Mid-Term (30)
                    </TableHead>
                    <TableHead key={`${subject.id}-exam`} className="text-center text-xs">
                      Exam (70)
                    </TableHead>
                    <TableHead key={`${subject.id}-total`} className="text-center text-xs bg-muted">
                      Total
                    </TableHead>
                  </>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student) => (
                <TableRow key={student.id}>
                  <TableCell className="font-medium sticky left-0 bg-background z-10">
                    {student.name}
                  </TableCell>
                  <TableCell className="sticky left-[200px] bg-background z-10">
                    <Badge variant="outline">{student.admissionNo}</Badge>
                  </TableCell>
                  {subjects.map((subject) => (
                    <>
                      <TableCell key={`${student.id}-${subject.id}-mid`} className="border-l">
                        <Input
                          type="text"
                          placeholder="0"
                          value={getScore(student.id, subject.id, "midTerm")}
                          onChange={(e) =>
                            handleScoreChange(student.id, subject.id, "midTerm", e.target.value)
                          }
                          className={`w-20 text-center ${
                            hasError(student.id, subject.id, "midTerm")
                              ? "border-destructive focus-visible:ring-destructive"
                              : ""
                          }`}
                        />
                      </TableCell>
                      <TableCell key={`${student.id}-${subject.id}-exam`}>
                        <Input
                          type="text"
                          placeholder="0"
                          value={getScore(student.id, subject.id, "exam")}
                          onChange={(e) =>
                            handleScoreChange(student.id, subject.id, "exam", e.target.value)
                          }
                          className={`w-20 text-center ${
                            hasError(student.id, subject.id, "exam")
                              ? "border-destructive focus-visible:ring-destructive"
                              : ""
                          }`}
                        />
                      </TableCell>
                      <TableCell key={`${student.id}-${subject.id}-total`} className="bg-muted">
                        <div className="text-center font-semibold">
                          {calculateTotal(student.id, subject.id)}
                        </div>
                      </TableCell>
                    </>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <AlertCircle className="w-4 h-4" />
          <span>Enter scores between 0-100. Mid-Term is out of 30, Exam is out of 70.</span>
        </div>
      </CardContent>
    </Card>
  );
}
