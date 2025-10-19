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
import { ClassFormDialog } from "./ClassFormDialog";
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

interface Class {
  id: string;
  name: string;
  level: string;
  section?: string;
  capacity: number;
  currentStudents: number;
  classTeacher: string;
}

const mockClasses: Class[] = [
  {
    id: "1",
    name: "Basic 1A",
    level: "Basic 1",
    section: "A",
    capacity: 30,
    currentStudents: 28,
    classTeacher: "Mrs. Adebayo",
  },
  {
    id: "2",
    name: "Basic 2A",
    level: "Basic 2",
    section: "A",
    capacity: 30,
    currentStudents: 25,
    classTeacher: "Mr. Okafor",
  },
  {
    id: "3",
    name: "Basic 3A",
    level: "Basic 3",
    section: "A",
    capacity: 30,
    currentStudents: 29,
    classTeacher: "Mrs. Ibrahim",
  },
  {
    id: "4",
    name: "JSS 1A",
    level: "JSS 1",
    section: "A",
    capacity: 35,
    currentStudents: 32,
    classTeacher: "Mr. Eze",
  },
  {
    id: "5",
    name: "JSS 2A",
    level: "JSS 2",
    section: "A",
    capacity: 35,
    currentStudents: 30,
    classTeacher: "Mrs. Musa",
  },
  {
    id: "6",
    name: "SS 1A",
    level: "SS 1",
    section: "A",
    capacity: 40,
    currentStudents: 35,
    classTeacher: "Mr. Adeyemi",
  },
];

export function ClassManagementTab() {
  const [classes, setClasses] = useState<Class[]>(mockClasses);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingClass, setEditingClass] = useState<Class | null>(null);
  const [deletingClass, setDeletingClass] = useState<Class | null>(null);

  const filteredClasses = classes.filter(
    (cls) =>
      cls.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.level.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.classTeacher.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEdit = (cls: Class) => {
    setEditingClass(cls);
    setIsDialogOpen(true);
  };

  const handleDelete = () => {
    if (deletingClass) {
      setClasses(classes.filter((c) => c.id !== deletingClass.id));
      toast({
        title: "Class Deleted",
        description: `${deletingClass.name} has been removed successfully.`,
      });
      setDeletingClass(null);
    }
  };

  const handleSave = (classData: Partial<Class>) => {
    if (editingClass) {
      setClasses(
        classes.map((c) =>
          c.id === editingClass.id ? { ...c, ...classData } : c
        )
      );
      toast({
        title: "Class Updated",
        description: "Class information has been updated successfully.",
      });
    } else {
      const newClass: Class = {
        id: String(classes.length + 1),
        currentStudents: 0,
        ...classData as Class,
      };
      setClasses([...classes, newClass]);
      toast({
        title: "Class Created",
        description: "New class has been added successfully.",
      });
    }
    setEditingClass(null);
    setIsDialogOpen(false);
  };

  const getCapacityStatus = (current: number, capacity: number) => {
    const percentage = (current / capacity) * 100;
    if (percentage >= 90) return "destructive";
    if (percentage >= 75) return "secondary";
    return "default";
  };

  return (
    <Card className="border-2">
      <CardHeader>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="relative flex-1 w-full sm:max-w-sm">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search classes..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button
            variant="hero"
            className="gap-2"
            onClick={() => {
              setEditingClass(null);
              setIsDialogOpen(true);
            }}
          >
            <Plus className="w-4 h-4" />
            Add Class
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Class Name</TableHead>
                <TableHead>Level</TableHead>
                <TableHead>Class Teacher</TableHead>
                <TableHead>Students</TableHead>
                <TableHead>Capacity</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClasses.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8">
                    <p className="text-muted-foreground">
                      No classes found
                    </p>
                  </TableCell>
                </TableRow>
              ) : (
                filteredClasses.map((cls) => (
                  <TableRow key={cls.id}>
                    <TableCell className="font-medium">{cls.name}</TableCell>
                    <TableCell>{cls.level}</TableCell>
                    <TableCell>{cls.classTeacher}</TableCell>
                    <TableCell>{cls.currentStudents}</TableCell>
                    <TableCell>
                      <Badge
                        variant={getCapacityStatus(
                          cls.currentStudents,
                          cls.capacity
                        )}
                      >
                        {cls.capacity}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(cls)}
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setDeletingClass(cls)}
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

      <ClassFormDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        classData={editingClass}
        onSave={handleSave}
      />

      <AlertDialog
        open={!!deletingClass}
        onOpenChange={() => setDeletingClass(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Class</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete {deletingClass?.name}? This action
              cannot be undone.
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
