import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import { GraduationCap, Users } from "lucide-react";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <GraduationCap className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Staff Portal
            </h1>
            <p className="text-muted-foreground text-lg">
              For administrators, teachers, and school staff members
            </p>
          </div>

          <Card className="p-8 hover:shadow-[var(--shadow-medium)] transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/20">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
                <Users className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-3">
                Staff Login
              </h2>
              <p className="text-muted-foreground mb-6">
                Sign in to manage students, academics, examinations, and school finances
              </p>
              <Link to="/staff-login" className="block">
                <Button variant="hero" size="lg" className="w-full">
                  Sign In
                </Button>
              </Link>
              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  Manage students, exams, finances, and more
                </p>
              </div>
            </div>
          </Card>

          {/* Sign Up Link */}
          <div className="text-center mt-12 p-8 bg-muted/30 rounded-lg">
            <p className="text-muted-foreground mb-4">
              Don't have an account yet?
            </p>
            <Link to="/school-signup">
              <Button variant="outline" size="lg" className="gap-2">
                <GraduationCap className="w-5 h-5" />
                Register Your School
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
