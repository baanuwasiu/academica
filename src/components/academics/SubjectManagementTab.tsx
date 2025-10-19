import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { SubjectFormDialog } from "./SubjectFormDialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "@/hooks/use-toast";

interface Subject {
  id: string;
  name: string;
  code: string;
  category: string;
  description?: string;
}

const mockSubjects: Subject[] = [
  {
    id: "1",
    name: "Mathematics",
    code: "MAT",
    category: "Core",
    description: "General Mathematics",
  },
  {
    id: "2",
    name: "English Language",
    code: "ENG",
    category: "Core",
    description: "Communication and Language Skills",
  },
  {
    id: "3",
    name: "Biology",
    code: "BIO",
    category: "Science",
    description: "Life Sciences",
  },
  {
    id: "4",
    name: "Chemistry",
    code: "CHE",
    category: "Science",
    description: "Chemical Sciences",
  },
  {
    id: "5",
    name: "Physics",
    code: "PHY",
    category: "Science",
    description: "Physical Sciences",
  },
  {
    id: "6",
    name: "Geography",
    code: "GEO",
    category: "Social Sciences",
    description: "Physical and Human Geography",
  },
  {
    id: "7",
    name: "Computer Science",
    code: "CSC",
    category: "Technology",
    description: "Information and Communication Technology",
  },
  {
    id: "8",
    name: "Fine Arts",
    code: "ART",
    category: "Arts",
    description: "Visual Arts and Creativity",
  },
];

export function SubjectManagementTab() {
  const [subjects, setSubjects] = useState<Subject[]>(mockSubjects);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [deletingSubject, setDeletingSubject] = useState<Subject | null>(null);

  const filteredSubjects = subjects.filter(
    (subject) =>
      subject.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subject.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subject.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEdit = (subject: Subject) => {
    setEditingSubject(subject);
    setIsDialogOpen(true);
  };

  const handleDelete = () => {
    if (deletingSubject) {
      setSubjects(subjects.filter((s) => s.id !== deletingSubject.id));
      toast({
        title: "Subject Deleted",
        description: `${deletingSubject.name} has been removed successfully.`,
      });
      setDeletingSubject(null);
    }
  };

  const handleSave = (subjectData: Partial<Subject>) => {
    if (editingSubject) {
      setSubjects(
        subjects.map((s) =>
          s.id === editingSubject.id ? { ...s, ...subjectData } : s
        )
      );
      toast({
        title: "Subject Updated",
        description: "Subject information has been updated successfully.",
      });
    } else {
      const newSubject: Subject = {
        id: String(subjects.length + 1),
        ...subjectData as Subject,
      };
      setSubjects([...subjects, newSubject]);
      toast({
        title: "Subject Created",
        description: "New subject has been added successfully.",
      });
    }
    setEditingSubject(null);
    setIsDialogOpen(false);
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Core: "default",
      Science: "secondary",
      "Social Sciences": "outline",
      Technology: "default",
      Arts: "secondary",
    };
    return colors[category] || "outline";
  };

  return (
    <Card className="border-2">
      <CardHeader>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="relative flex-1 w-full sm:max-w-sm">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search subjects..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button
            variant="hero"
            className="gap-2"
            onClick={() => {
              setEditingSubject(null);
              setIsDialogOpen(true);
            }}
          >
            <Plus className="w-4 h-4" />
            Add Subject
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Subject Code</TableHead>
                <TableHead>Subject Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSubjects.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8">
                    <p className="text-muted-foreground">No subjects found</p>
                  </TableCell>
                </TableRow>
              ) : (
                filteredSubjects.map((subject) => (
                  <TableRow key={subject.id}>
                    <TableCell className="font-medium">{subject.code}</TableCell>
                    <TableCell>{subject.name}</TableCell>
                    <TableCell>
                      <Badge variant={getCategoryColor(subject.category) as any}>
                        {subject.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {subject.description || "—"}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(subject)}
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setDeletingSubject(subject)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>

      <SubjectFormDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        subjectData={editingSubject}
        onSave={handleSave}
      />

      <AlertDialog
        open={!!deletingSubject}
        onOpenChange={() => setDeletingSubject(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Subject</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete {deletingSubject?.name}? This
              action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}
