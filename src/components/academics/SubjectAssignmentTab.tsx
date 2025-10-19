import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";

interface Assignment {
  classId: string;
  className: string;
  subjects: string[];
}

const mockClasses = [
  "Basic 1A",
  "Basic 2A",
  "Basic 3A",
  "JSS 1A",
  "JSS 2A",
  "SS 1A",
];

const mockSubjects = [
  "Mathematics",
  "English Language",
  "Biology",
  "Chemistry",
  "Physics",
  "Geography",
  "Computer Science",
  "Fine Arts",
];

const initialAssignments: Assignment[] = [
  {
    classId: "1",
    className: "Basic 1A",
    subjects: ["Mathematics", "English Language", "Computer Science"],
  },
  {
    classId: "2",
    className: "Basic 2A",
    subjects: ["Mathematics", "English Language", "Geography"],
  },
  {
    classId: "4",
    className: "JSS 1A",
    subjects: [
      "Mathematics",
      "English Language",
      "Biology",
      "Computer Science",
    ],
  },
];

export function SubjectAssignmentTab() {
  const [assignments, setAssignments] = useState<Assignment[]>(
    initialAssignments
  );
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");

  const handleAddAssignment = () => {
    if (!selectedClass || !selectedSubject) {
      toast({
        title: "Incomplete Selection",
        description: "Please select both a class and a subject.",
        variant: "destructive",
      });
      return;
    }

    const existingAssignment = assignments.find(
      (a) => a.className === selectedClass
    );

    if (existingAssignment) {
      if (existingAssignment.subjects.includes(selectedSubject)) {
        toast({
          title: "Already Assigned",
          description: `${selectedSubject} is already assigned to ${selectedClass}.`,
          variant: "destructive",
        });
        return;
      }

      setAssignments(
        assignments.map((a) =>
          a.className === selectedClass
            ? { ...a, subjects: [...a.subjects, selectedSubject] }
            : a
        )
      );
    } else {
      const newAssignment: Assignment = {
        classId: String(assignments.length + 1),
        className: selectedClass,
        subjects: [selectedSubject],
      };
      setAssignments([...assignments, newAssignment]);
    }

    toast({
      title: "Subject Assigned",
      description: `${selectedSubject} has been assigned to ${selectedClass}.`,
    });

    setSelectedSubject("");
  };

  const handleRemoveSubject = (className: string, subject: string) => {
    setAssignments(
      assignments.map((a) =>
        a.className === className
          ? { ...a, subjects: a.subjects.filter((s) => s !== subject) }
          : a
      ).filter((a) => a.subjects.length > 0)
    );

    toast({
      title: "Subject Removed",
      description: `${subject} has been removed from ${className}.`,
    });
  };

  return (
    <div className="space-y-6">
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Assign Subject to Class</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger>
                  <SelectValue placeholder="Select class" />
                </SelectTrigger>
                <SelectContent>
                  {mockClasses.map((cls) => (
                    <SelectItem key={cls} value={cls}>
                      {cls}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1">
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger>
                  <SelectValue placeholder="Select subject" />
                </SelectTrigger>
                <SelectContent>
                  {mockSubjects.map((subject) => (
                    <SelectItem key={subject} value={subject}>
                      {subject}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button variant="hero" onClick={handleAddAssignment} className="gap-2">
              <Plus className="w-4 h-4" />
              Assign
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {assignments.map((assignment) => (
          <Card key={assignment.classId} className="border-2">
            <CardHeader>
              <CardTitle className="text-lg">{assignment.className}</CardTitle>
              <p className="text-sm text-muted-foreground">
                {assignment.subjects.length} subject(s) assigned
              </p>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {assignment.subjects.map((subject) => (
                  <Badge
                    key={subject}
                    variant="secondary"
                    className="gap-2 pr-1"
                  >
                    <span>{subject}</span>
                    <button
                      onClick={() =>
                        handleRemoveSubject(assignment.className, subject)
                      }
                      className="hover:bg-background/20 rounded-full p-0.5 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {assignments.length === 0 && (
        <Card className="border-2 border-dashed">
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">
              No subject assignments yet. Start by assigning subjects to classes
              above.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
