import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ResultEntryGrid } from "@/components/results/ResultEntryGrid";
import { PaymentModal } from "@/components/results/PaymentModal";
import { StudentResultsList } from "@/components/results/StudentResultsList";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ClipboardList, CreditCard, CheckCircle, Zap, Eye } from "lucide-react";
import { toast } from "sonner";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Results = () => {
  const [selectedClass, setSelectedClass] = useState<string>("");
  const [selectedTerm, setSelectedTerm] = useState<string>("");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isProcessed, setIsProcessed] = useState(false);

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

  const studentCount = 50; // Mock student count

  const handleProcessResults = () => {
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = () => {
    setIsProcessed(true);
    toast.success("Payment Successful!", {
      description: "Results have been processed and ledger generated successfully.",
    });
  };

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
        <>
          {isProcessed && (
            <Alert className="bg-primary/10 border-primary">
              <CheckCircle className="h-4 w-4 text-primary" />
              <AlertDescription className="text-primary">
                <strong>Results Processed Successfully!</strong> Results have been aggregated, grades calculated, and ledger generated for {studentCount} students.
              </AlertDescription>
            </Alert>
          )}

          <Tabs defaultValue="entry" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="entry" className="flex items-center gap-2">
                <ClipboardList className="w-4 h-4" />
                Score Entry
              </TabsTrigger>
              <TabsTrigger value="view" className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                View Results
              </TabsTrigger>
            </TabsList>

            <TabsContent value="entry" className="space-y-6">
              <ResultEntryGrid 
                classId={selectedClass} 
                termId={selectedTerm}
                className={classes.find(c => c.id === selectedClass)?.name || ""}
                term={terms.find(t => t.id === selectedTerm)?.name || ""}
              />

              <Card className="border-primary/20 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-primary/10 to-primary/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Zap className="h-5 w-5 text-primary" />
                        Ready to Process Results?
                      </CardTitle>
                      <CardDescription className="mt-1">
                        Generate comprehensive results and ledger for all students
                      </CardDescription>
                    </div>
                    <Badge variant="secondary" className="text-lg px-4 py-2">
                      {studentCount} Students
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">
                        This will process all entered scores, calculate grades, generate report cards, and update the student ledger.
                      </p>
                      <p className="text-sm font-medium text-primary">
                        Processing fee: ₦150 per student
                      </p>
                    </div>
                    <Button
                      size="lg"
                      onClick={handleProcessResults}
                      disabled={isProcessed}
                      className="w-full sm:w-auto shadow-lg hover:shadow-xl transition-shadow"
                    >
                      <CreditCard className="w-5 h-5 mr-2" />
                      {isProcessed ? "Already Processed" : "Process Results & Generate Ledger"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="view">
              <StudentResultsList
                classId={selectedClass}
                termId={selectedTerm}
                className={classes.find(c => c.id === selectedClass)?.name || ""}
                term={terms.find(t => t.id === selectedTerm)?.name || ""}
              />
            </TabsContent>
          </Tabs>

          <PaymentModal
            open={showPaymentModal}
            onOpenChange={setShowPaymentModal}
            studentCount={studentCount}
            className={classes.find(c => c.id === selectedClass)?.name || ""}
            term={terms.find(t => t.id === selectedTerm)?.name || ""}
            onPaymentSuccess={handlePaymentSuccess}
          />
        </>
      )}
    </div>
  );
};

export default Results;
