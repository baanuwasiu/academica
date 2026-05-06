import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { ClipboardList, FileQuestion, Scale, Plus, Trash2, Edit, Monitor } from "lucide-react";
import { toast } from "sonner";

type QuestionType = "mcq" | "true_false" | "short" | "essay";

interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options: string[];
  correctAnswer: string;
  marks: number;
  subject: string;
}

interface Exam {
  id: string;
  title: string;
  subject: string;
  classLevel: string;
  duration: number; // minutes
  totalMarks: number;
  mode: "CBT" | "Written";
  status: "Draft" | "Published" | "Closed";
  startDate: string;
  questions: number;
}

interface GradeBand {
  id: string;
  grade: string;
  min: number;
  max: number;
  remark: string;
}

const Examinations = () => {
  const [exams, setExams] = useState<Exam[]>([
    {
      id: "ex1",
      title: "First Term Mathematics Exam",
      subject: "Mathematics",
      classLevel: "JSS 2",
      duration: 60,
      totalMarks: 100,
      mode: "CBT",
      status: "Published",
      startDate: "2026-05-15",
      questions: 25,
    },
    {
      id: "ex2",
      title: "English Language Mid-Term",
      subject: "English Language",
      classLevel: "SSS 1",
      duration: 90,
      totalMarks: 100,
      mode: "Written",
      status: "Draft",
      startDate: "2026-05-20",
      questions: 0,
    },
  ]);

  const [questions, setQuestions] = useState<Question[]>([
    {
      id: "q1",
      text: "What is 12 × 8?",
      type: "mcq",
      options: ["86", "96", "108", "112"],
      correctAnswer: "96",
      marks: 2,
      subject: "Mathematics",
    },
    {
      id: "q2",
      text: "The Earth revolves around the Sun.",
      type: "true_false",
      options: ["True", "False"],
      correctAnswer: "True",
      marks: 1,
      subject: "Basic Science",
    },
  ]);

  const [grades, setGrades] = useState<GradeBand[]>([
    { id: "g1", grade: "A", min: 75, max: 100, remark: "Excellent" },
    { id: "g2", grade: "B", min: 65, max: 74, remark: "Very Good" },
    { id: "g3", grade: "C", min: 50, max: 64, remark: "Good" },
    { id: "g4", grade: "D", min: 45, max: 49, remark: "Pass" },
    { id: "g5", grade: "E", min: 40, max: 44, remark: "Fair" },
    { id: "g6", grade: "F", min: 0, max: 39, remark: "Fail" },
  ]);

  // Exam dialog
  const [examOpen, setExamOpen] = useState(false);
  const [examForm, setExamForm] = useState<Partial<Exam>>({
    title: "",
    subject: "",
    classLevel: "",
    duration: 60,
    totalMarks: 100,
    mode: "CBT",
    startDate: "",
  });

  const saveExam = () => {
    if (!examForm.title || !examForm.subject || !examForm.classLevel) {
      toast.error("Please fill all required fields");
      return;
    }
    const newExam: Exam = {
      id: `ex${Date.now()}`,
      title: examForm.title!,
      subject: examForm.subject!,
      classLevel: examForm.classLevel!,
      duration: Number(examForm.duration) || 60,
      totalMarks: Number(examForm.totalMarks) || 100,
      mode: (examForm.mode as "CBT" | "Written") || "CBT",
      status: "Draft",
      startDate: examForm.startDate || new Date().toISOString().split("T")[0],
      questions: 0,
    };
    setExams([...exams, newExam]);
    setExamOpen(false);
    setExamForm({ title: "", subject: "", classLevel: "", duration: 60, totalMarks: 100, mode: "CBT", startDate: "" });
    toast.success("Exam created successfully");
  };

  const togglePublish = (id: string) => {
    setExams(exams.map((e) => (e.id === id ? { ...e, status: e.status === "Published" ? "Draft" : "Published" } : e)));
    toast.success("Exam status updated");
  };

  const deleteExam = (id: string) => {
    setExams(exams.filter((e) => e.id !== id));
    toast.success("Exam deleted");
  };

  // Question dialog
  const [qOpen, setQOpen] = useState(false);
  const [qForm, setQForm] = useState<Partial<Question>>({
    text: "",
    type: "mcq",
    options: ["", "", "", ""],
    correctAnswer: "",
    marks: 1,
    subject: "",
  });

  const updateOption = (idx: number, value: string) => {
    const opts = [...(qForm.options || [])];
    opts[idx] = value;
    setQForm({ ...qForm, options: opts });
  };

  const saveQuestion = () => {
    if (!qForm.text || !qForm.subject) {
      toast.error("Please add the question text and subject");
      return;
    }
    if ((qForm.type === "mcq" || qForm.type === "true_false") && !qForm.correctAnswer) {
      toast.error("Please select the correct answer");
      return;
    }
    const newQ: Question = {
      id: `q${Date.now()}`,
      text: qForm.text!,
      type: (qForm.type as QuestionType) || "mcq",
      options:
        qForm.type === "true_false"
          ? ["True", "False"]
          : qForm.type === "mcq"
          ? (qForm.options || []).filter((o) => o.trim())
          : [],
      correctAnswer: qForm.correctAnswer || "",
      marks: Number(qForm.marks) || 1,
      subject: qForm.subject!,
    };
    setQuestions([...questions, newQ]);
    setQOpen(false);
    setQForm({ text: "", type: "mcq", options: ["", "", "", ""], correctAnswer: "", marks: 1, subject: "" });
    toast.success("Question added to bank");
  };

  const deleteQuestion = (id: string) => {
    setQuestions(questions.filter((q) => q.id !== id));
    toast.success("Question deleted");
  };

  // Grade band edit
  const updateGrade = (id: string, field: keyof GradeBand, value: string | number) => {
    setGrades(grades.map((g) => (g.id === id ? { ...g, [field]: value } : g)));
  };

  const addGrade = () => {
    setGrades([...grades, { id: `g${Date.now()}`, grade: "", min: 0, max: 0, remark: "" }]);
  };

  const removeGrade = (id: string) => {
    setGrades(grades.filter((g) => g.id !== id));
  };

  const saveGrades = () => {
    toast.success("Grading system saved");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Examinations</h2>
          <p className="text-muted-foreground mt-1">
            Create exams, build CBT questions, and configure your grading system
          </p>
        </div>
      </div>

      <Tabs defaultValue="exams" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 bg-primary/10">
          <TabsTrigger value="exams" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <ClipboardList className="w-4 h-4" /> Exams
          </TabsTrigger>
          <TabsTrigger value="questions" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <FileQuestion className="w-4 h-4" /> Question Bank
          </TabsTrigger>
          <TabsTrigger value="grading" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Scale className="w-4 h-4" /> Grading System
          </TabsTrigger>
        </TabsList>

        {/* Exams */}
        <TabsContent value="exams">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>All Exams</CardTitle>
                <CardDescription>Manage scheduled exams and CBT tests</CardDescription>
              </div>
              <Dialog open={examOpen} onOpenChange={setExamOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" /> New Exam
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create Exam</DialogTitle>
                    <DialogDescription>Set up a new examination or CBT</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-3">
                    <div>
                      <Label>Title</Label>
                      <Input value={examForm.title} onChange={(e) => setExamForm({ ...examForm, title: e.target.value })} />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label>Subject</Label>
                        <Input value={examForm.subject} onChange={(e) => setExamForm({ ...examForm, subject: e.target.value })} />
                      </div>
                      <div>
                        <Label>Class</Label>
                        <Input
                          placeholder="e.g. JSS 2"
                          value={examForm.classLevel}
                          onChange={(e) => setExamForm({ ...examForm, classLevel: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <Label>Duration (min)</Label>
                        <Input
                          type="number"
                          value={examForm.duration}
                          onChange={(e) => setExamForm({ ...examForm, duration: Number(e.target.value) })}
                        />
                      </div>
                      <div>
                        <Label>Total Marks</Label>
                        <Input
                          type="number"
                          value={examForm.totalMarks}
                          onChange={(e) => setExamForm({ ...examForm, totalMarks: Number(e.target.value) })}
                        />
                      </div>
                      <div>
                        <Label>Mode</Label>
                        <Select
                          value={examForm.mode}
                          onValueChange={(v) => setExamForm({ ...examForm, mode: v as "CBT" | "Written" })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="CBT">CBT</SelectItem>
                            <SelectItem value="Written">Written</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label>Start Date</Label>
                      <Input
                        type="date"
                        value={examForm.startDate}
                        onChange={(e) => setExamForm({ ...examForm, startDate: e.target.value })}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setExamOpen(false)}>Cancel</Button>
                    <Button onClick={saveExam}>Create Exam</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Mode</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Marks</TableHead>
                      <TableHead>Questions</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {exams.map((e) => (
                      <TableRow key={e.id}>
                        <TableCell className="font-medium">{e.title}</TableCell>
                        <TableCell>{e.subject}</TableCell>
                        <TableCell>{e.classLevel}</TableCell>
                        <TableCell>
                          <Badge variant={e.mode === "CBT" ? "default" : "secondary"} className="gap-1">
                            {e.mode === "CBT" && <Monitor className="w-3 h-3" />}
                            {e.mode}
                          </Badge>
                        </TableCell>
                        <TableCell>{e.duration} min</TableCell>
                        <TableCell>{e.totalMarks}</TableCell>
                        <TableCell>{e.questions}</TableCell>
                        <TableCell>{e.startDate}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              e.status === "Published" ? "default" : e.status === "Draft" ? "outline" : "secondary"
                            }
                          >
                            {e.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button size="sm" variant="ghost" onClick={() => togglePublish(e.id)}>
                              {e.status === "Published" ? "Unpublish" : "Publish"}
                            </Button>
                            <Button size="icon" variant="ghost" onClick={() => deleteExam(e.id)}>
                              <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                    {exams.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={10} className="text-center text-muted-foreground py-8">
                          No exams yet. Create your first one.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Question Bank */}
        <TabsContent value="questions">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Question Bank</CardTitle>
                <CardDescription>Build reusable questions for CBT and written exams</CardDescription>
              </div>
              <Dialog open={qOpen} onOpenChange={setQOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" /> Add Question
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>New Question</DialogTitle>
                    <DialogDescription>Compose a question and define the correct answer</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label>Subject</Label>
                        <Input value={qForm.subject} onChange={(e) => setQForm({ ...qForm, subject: e.target.value })} />
                      </div>
                      <div>
                        <Label>Type</Label>
                        <Select
                          value={qForm.type}
                          onValueChange={(v) =>
                            setQForm({
                              ...qForm,
                              type: v as QuestionType,
                              correctAnswer: "",
                              options: v === "true_false" ? ["True", "False"] : ["", "", "", ""],
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="mcq">Multiple Choice</SelectItem>
                            <SelectItem value="true_false">True / False</SelectItem>
                            <SelectItem value="short">Short Answer</SelectItem>
                            <SelectItem value="essay">Essay</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label>Question</Label>
                      <Textarea
                        rows={3}
                        value={qForm.text}
                        onChange={(e) => setQForm({ ...qForm, text: e.target.value })}
                      />
                    </div>

                    {qForm.type === "mcq" && (
                      <div className="space-y-2">
                        <Label>Options (select the correct one)</Label>
                        <RadioGroup value={qForm.correctAnswer} onValueChange={(v) => setQForm({ ...qForm, correctAnswer: v })}>
                          {(qForm.options || []).map((opt, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <RadioGroupItem value={opt} id={`opt-${i}`} disabled={!opt} />
                              <Input
                                placeholder={`Option ${i + 1}`}
                                value={opt}
                                onChange={(e) => updateOption(i, e.target.value)}
                              />
                            </div>
                          ))}
                        </RadioGroup>
                      </div>
                    )}

                    {qForm.type === "true_false" && (
                      <div>
                        <Label>Correct Answer</Label>
                        <RadioGroup
                          value={qForm.correctAnswer}
                          onValueChange={(v) => setQForm({ ...qForm, correctAnswer: v })}
                          className="flex gap-6 mt-2"
                        >
                          <div className="flex items-center gap-2">
                            <RadioGroupItem value="True" id="tf-true" /> <Label htmlFor="tf-true">True</Label>
                          </div>
                          <div className="flex items-center gap-2">
                            <RadioGroupItem value="False" id="tf-false" /> <Label htmlFor="tf-false">False</Label>
                          </div>
                        </RadioGroup>
                      </div>
                    )}

                    {qForm.type === "short" && (
                      <div>
                        <Label>Expected Answer</Label>
                        <Input
                          value={qForm.correctAnswer}
                          onChange={(e) => setQForm({ ...qForm, correctAnswer: e.target.value })}
                        />
                      </div>
                    )}

                    {qForm.type === "essay" && (
                      <p className="text-sm text-muted-foreground">
                        Essay questions are graded manually by the assigned teacher.
                      </p>
                    )}

                    <div>
                      <Label>Marks</Label>
                      <Input
                        type="number"
                        className="w-32"
                        value={qForm.marks}
                        onChange={(e) => setQForm({ ...qForm, marks: Number(e.target.value) })}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setQOpen(false)}>Cancel</Button>
                    <Button onClick={saveQuestion}>Save Question</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {questions.map((q, idx) => (
                  <div key={q.id} className="border rounded-lg p-4 hover:bg-accent/30 transition-colors">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <Badge variant="outline">Q{idx + 1}</Badge>
                          <Badge variant="secondary">{q.subject}</Badge>
                          <Badge>{q.type.replace("_", " ").toUpperCase()}</Badge>
                          <span className="text-xs text-muted-foreground">{q.marks} mark(s)</span>
                        </div>
                        <p className="font-medium text-foreground">{q.text}</p>
                        {q.options.length > 0 && (
                          <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1 text-sm">
                            {q.options.map((o, i) => (
                              <li
                                key={i}
                                className={`px-2 py-1 rounded ${
                                  o === q.correctAnswer ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground"
                                }`}
                              >
                                {String.fromCharCode(65 + i)}. {o}
                              </li>
                            ))}
                          </ul>
                        )}
                        {(q.type === "short") && q.correctAnswer && (
                          <p className="mt-2 text-sm">
                            <span className="text-muted-foreground">Answer:</span>{" "}
                            <span className="text-primary font-medium">{q.correctAnswer}</span>
                          </p>
                        )}
                      </div>
                      <Button size="icon" variant="ghost" onClick={() => deleteQuestion(q.id)}>
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))}
                {questions.length === 0 && (
                  <p className="text-center text-muted-foreground py-8">
                    No questions yet. Add one to start your bank.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Grading */}
        <TabsContent value="grading">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Grading System</CardTitle>
                <CardDescription>Configure score-to-grade mapping (0–100)</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={addGrade} className="gap-2">
                  <Plus className="w-4 h-4" /> Add Band
                </Button>
                <Button onClick={saveGrades}>Save</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Grade</TableHead>
                      <TableHead>Min Score</TableHead>
                      <TableHead>Max Score</TableHead>
                      <TableHead>Remark</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {grades.map((g) => (
                      <TableRow key={g.id}>
                        <TableCell>
                          <Input
                            className="w-20"
                            value={g.grade}
                            onChange={(e) => updateGrade(g.id, "grade", e.target.value)}
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min={0}
                            max={100}
                            className="w-24"
                            value={g.min}
                            onChange={(e) => updateGrade(g.id, "min", Number(e.target.value))}
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min={0}
                            max={100}
                            className="w-24"
                            value={g.max}
                            onChange={(e) => updateGrade(g.id, "max", Number(e.target.value))}
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            value={g.remark}
                            onChange={(e) => updateGrade(g.id, "remark", e.target.value)}
                          />
                        </TableCell>
                        <TableCell className="text-right">
                          <Button size="icon" variant="ghost" onClick={() => removeGrade(g.id)}>
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-6 border rounded-lg p-4 bg-muted/30">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-foreground">Auto-grade CBT submissions</p>
                    <p className="text-sm text-muted-foreground">
                      MCQ and True/False answers are graded instantly using this system.
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Examinations;
