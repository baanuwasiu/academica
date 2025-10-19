import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, Plus } from "lucide-react";

const Academics = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Academics Management</h2>
          <p className="text-muted-foreground mt-1">Manage classes, subjects, exams, and results</p>
        </div>
        <Button variant="hero" className="gap-2">
          <Plus className="w-4 h-4" />
          Create Class
        </Button>
      </div>

      <Card className="border-2">
        <CardHeader />
        <CardContent>
          <div className="text-center py-12">
            <GraduationCap className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Academics Module Coming Soon
            </h3>
            <p className="text-muted-foreground">
              Class management, exam scheduling, result processing, and more features in Phase 2
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Academics;
