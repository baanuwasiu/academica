import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SessionProvider } from "@/context/SessionContext";
import Index from "./pages/Index";
import SchoolSignup from "./pages/SchoolSignup";
import Login from "./pages/Login";
import StaffLogin from "./pages/StaffLogin";
import ParentLogin from "./pages/ParentLogin";
import { AdminLayout } from "./layouts/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import Students from "./pages/admin/Students";
import Academics from "./pages/admin/Academics";
import Attendance from "./pages/admin/Attendance";
import Timetable from "./pages/admin/Timetable";
import Results from "./pages/admin/Results";
import Examinations from "./pages/admin/Examinations";
import Admissions from "./pages/admin/Admissions";
import Finance from "./pages/admin/Finance";
import Payroll from "./pages/admin/Payroll";
import HR from "./pages/admin/HR";
import Wellbeing from "./pages/admin/Wellbeing";
import Facilities from "./pages/admin/Facilities";
import Communication from "./pages/admin/Communication";
import Analytics from "./pages/admin/Analytics";
import Reports from "./pages/admin/Reports";
import Users from "./pages/admin/Users";
import { ParentLayout } from "./layouts/ParentLayout";
import ParentDashboard from "./pages/parent/Dashboard";
import ParentResults from "./pages/parent/Results";
import ParentCommunication from "./pages/parent/Communication";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <SessionProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/school-signup" element={<SchoolSignup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/staff-login" element={<StaffLogin />} />
            <Route path="/parent-login" element={<ParentLogin />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="students" element={<Students />} />
              <Route path="academics" element={<Academics />} />
              <Route path="attendance" element={<Attendance />} />
              <Route path="timetable" element={<Timetable />} />
              <Route path="results" element={<Results />} />
              <Route path="examinations" element={<Examinations />} />
              <Route path="admissions" element={<Admissions />} />
              <Route path="finance" element={<Finance />} />
              <Route path="payroll" element={<Payroll />} />
              <Route path="hr" element={<HR />} />
              <Route path="wellbeing" element={<Wellbeing />} />
              <Route path="facilities" element={<Facilities />} />
              <Route path="communication" element={<Communication />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="reports" element={<Reports />} />
              <Route path="users" element={<Users />} />
            </Route>

            {/* Parent Routes */}
            <Route path="/parent" element={<ParentLayout />}>
              <Route path="dashboard" element={<ParentDashboard />} />
              <Route path="results" element={<ParentResults />} />
              <Route path="communication" element={<ParentCommunication />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </SessionProvider>
  </QueryClientProvider>
);

export default App;
