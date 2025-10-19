import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Users, Link2 } from "lucide-react";
import { ClassManagementTab } from "@/components/academics/ClassManagementTab";
import { SubjectManagementTab } from "@/components/academics/SubjectManagementTab";
import { SubjectAssignmentTab } from "@/components/academics/SubjectAssignmentTab";

const Academics = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Academic Management</h2>
        <p className="text-muted-foreground mt-1">
          Manage classes, subjects, and curriculum assignments
        </p>
      </div>

      <Tabs defaultValue="classes" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 bg-primary/10">
          <TabsTrigger
            value="classes"
            className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Users className="w-4 h-4" />
            Classes
          </TabsTrigger>
          <TabsTrigger
            value="subjects"
            className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <BookOpen className="w-4 h-4" />
            Subjects
          </TabsTrigger>
          <TabsTrigger
            value="assignment"
            className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Link2 className="w-4 h-4" />
            Subject Assignment
          </TabsTrigger>
        </TabsList>

        <TabsContent value="classes">
          <ClassManagementTab />
        </TabsContent>

        <TabsContent value="subjects">
          <SubjectManagementTab />
        </TabsContent>

        <TabsContent value="assignment">
          <SubjectAssignmentTab />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Academics;
