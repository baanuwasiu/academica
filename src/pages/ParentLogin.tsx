import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Navbar from "@/components/Navbar";
import { UserCircle, Mail, Lock, ArrowRight, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";

const ParentLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      toast.error("Please fill in all fields");
      return;
    }

    // Mock successful login
    toast.success("Login successful! Welcome back.");
    
    // Simulate navigation to parent dashboard
    setTimeout(() => {
      toast.info("Parent portal coming soon in Phase 2!");
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-md">
          <Link to="/login" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to portal selection
          </Link>

          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 mb-4">
              <UserCircle className="w-8 h-8 text-secondary" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Parent Login
            </h1>
            <p className="text-muted-foreground text-lg">
              Access your child's information
            </p>
          </div>

          <Card className="p-8 shadow-[var(--shadow-medium)]">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground font-medium flex items-center gap-2">
                  <Mail className="w-4 h-4 text-secondary" />
                  Email Address
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="parent@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="h-12"
                  required
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground font-medium flex items-center gap-2">
                  <Lock className="w-4 h-4 text-secondary" />
                  Password
                </Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  className="h-12"
                  required
                />
              </div>

              {/* Forgot Password */}
              <div className="text-right">
                <a href="#" className="text-sm text-primary hover:underline">
                  Forgot password?
                </a>
              </div>

              {/* Submit Button */}
              <Button type="submit" variant="outline" size="lg" className="w-full gap-2">
                Sign In
                <ArrowRight className="w-5 h-5" />
              </Button>
            </form>
          </Card>

          {/* Info Box */}
          <Card className="mt-8 p-6 bg-muted/30 border-2">
            <h3 className="font-semibold text-foreground mb-2">Parent Portal Features:</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• View your child's grades and report cards</li>
              <li>• Track attendance and behavior reports</li>
              <li>• Monitor fee payments and balances</li>
              <li>• Communicate with teachers</li>
              <li>• Access school announcements</li>
            </ul>
          </Card>

          {/* Request Access */}
          <div className="text-center mt-8 text-sm text-muted-foreground">
            Don't have login credentials?{" "}
            <a href="#" className="text-primary hover:underline font-medium">
              Request access from your school
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentLogin;
