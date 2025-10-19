import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { User, FileText, MessageSquare, TrendingUp, Award } from "lucide-react";

interface Child {
  id: string;
  name: string;
  class: string;
  admissionNumber: string;
  status: "Active" | "On Leave";
  profileImage: string;
  currentTerm: string;
  currentSession: string;
  attendance: string;
  lastResult: {
    term: string;
    average: number;
    position: string;
  };
}

const mockChildren: Child[] = [
  {
    id: "1",
    name: "Chinedu Okafor",
    class: "JSS 2A",
    admissionNumber: "BFA/2023/001",
    status: "Active",
    profileImage: "/src/assets/student-1.jpg",
    currentTerm: "Second Term",
    currentSession: "2024/2025",
    attendance: "95%",
    lastResult: {
      term: "First Term 2024/2025",
      average: 78.5,
      position: "3rd",
    },
  },
  {
    id: "2",
    name: "Amina Okafor",
    class: "Primary 5B",
    admissionNumber: "BFA/2024/045",
    status: "Active",
    profileImage: "/src/assets/student-2.jpg",
    currentTerm: "Second Term",
    currentSession: "2024/2025",
    attendance: "98%",
    lastResult: {
      term: "First Term 2024/2025",
      average: 85.2,
      position: "2nd",
    },
  },
];

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Welcome Back, Mr. Okafor</h2>
        <p className="text-muted-foreground mt-1">
          View your children's academic progress and school information
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/parent/results")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">View Results</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">
              Access term reports and grades
            </p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/parent/communication")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Contact School</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">
              Send messages or schedule meetings
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Enrolled Children</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockChildren.length}</div>
            <p className="text-xs text-muted-foreground">
              All active students
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Children Cards */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-foreground">My Children/Wards</h3>
        <div className="grid gap-6 md:grid-cols-2">
          {mockChildren.map((child) => (
            <Card key={child.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-primary/5 pb-4">
                <div className="flex items-start gap-4">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-background shadow-md">
                    <img
                      src={child.profileImage}
                      alt={child.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl">{child.name}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      {child.admissionNumber}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="default">{child.class}</Badge>
                      <Badge variant={child.status === "Active" ? "default" : "secondary"}>
                        {child.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-6">
                <div className="space-y-4">
                  {/* Academic Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Current Session</p>
                      <p className="font-medium">{child.currentSession}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Current Term</p>
                      <p className="font-medium">{child.currentTerm}</p>
                    </div>
                  </div>

                  {/* Last Result Summary */}
                  <div className="rounded-lg border bg-muted/30 p-4 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <Award className="h-4 w-4 text-primary" />
                      Last Term Performance
                    </div>
                    <div className="grid grid-cols-3 gap-3 text-sm">
                      <div>
                        <p className="text-xs text-muted-foreground">Average</p>
                        <p className="font-bold text-primary">{child.lastResult.average}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Position</p>
                        <p className="font-bold">{child.lastResult.position}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Attendance</p>
                        <p className="font-bold text-green-600">{child.attendance}</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="default"
                      className="flex-1 gap-2"
                      onClick={() => navigate("/parent/results", { state: { childId: child.id } })}
                    >
                      <FileText className="h-4 w-4" />
                      View Results
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1 gap-2"
                      onClick={() => navigate("/parent/communication", { state: { childName: child.name } })}
                    >
                      <MessageSquare className="h-4 w-4" />
                      Contact
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
