import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { ResultEntryGrid } from "@/components/results/ResultEntryGrid";
import { ClipboardList } from "lucide-react";

const Results = () => {
  const [selectedClass, setSelectedClass] = useState<string>("");
  const [selectedTerm, setSelectedTerm] = useState<string>("");

  // Mock data for classes
  const classes = [
    { id: "1", name: "Basic 1" },
    { id: "2", name: "Basic 2" },
    { id: "3", name: "Basic 3" },
    { id: "4", name: "JSS 1" },
    { id: "5", name: "JSS 2" },
    { id: "6", name: "SS 1" },
  ];

  // Mock data for terms
  const terms = [
    { id: "1", name: "First Term 2024/2025" },
    { id: "2", name: "Second Term 2024/2025" },
    { id: "3", name: "Third Term 2024/2025" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Term Result Entry</h2>
        <p className="text-muted-foreground mt-1">
          Enter and manage student scores for selected class and term
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardList className="w-5 h-5" />
            Select Class and Term
          </CardTitle>
          <CardDescription>
            Choose a class and academic term to begin entering student results
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="class-select">Class</Label>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger id="class-select">
                  <SelectValue placeholder="Select a class" />
                </SelectTrigger>
                <SelectContent>
                  {classes.map((cls) => (
                    <SelectItem key={cls.id} value={cls.id}>
                      {cls.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="term-select">Academic Term</Label>
              <Select value={selectedTerm} onValueChange={setSelectedTerm}>
                <SelectTrigger id="term-select">
                  <SelectValue placeholder="Select a term" />
                </SelectTrigger>
                <SelectContent>
                  {terms.map((term) => (
                    <SelectItem key={term.id} value={term.id}>
                      {term.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {selectedClass && selectedTerm && (
        <ResultEntryGrid 
          classId={selectedClass} 
          termId={selectedTerm}
          className={classes.find(c => c.id === selectedClass)?.name || ""}
          term={terms.find(t => t.id === selectedTerm)?.name || ""}
        />
      )}
    </div>
  );
};

export default Results;
