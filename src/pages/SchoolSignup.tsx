import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Navbar from "@/components/Navbar";
import { GraduationCap, Building2, User, Mail, Lock, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const SchoolSignup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    schoolName: "",
    adminName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.schoolName || !formData.adminName || !formData.email || !formData.password) {
      toast.error("Please fill in all fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (formData.password.length < 8) {
      toast.error("Password must be at least 8 characters long");
      return;
    }

    // Mock successful registration
    toast.success(`Welcome to Academica, ${formData.schoolName}!`);
    
    // Simulate navigation to dashboard
    setTimeout(() => {
      navigate("/login");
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
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Building2 className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Register Your School
            </h1>
            <p className="text-muted-foreground text-lg">
              Join hundreds of Nigerian schools using Academica
            </p>
          </div>

          <Card className="p-8 shadow-[var(--shadow-medium)]">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* School Name */}
              <div className="space-y-2">
                <Label htmlFor="schoolName" className="text-foreground font-medium flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-primary" />
                  School Name
                </Label>
                <Input
                  id="schoolName"
                  name="schoolName"
                  type="text"
                  placeholder="e.g., Bright Future Academy"
                  value={formData.schoolName}
                  onChange={handleChange}
                  className="h-12"
                  required
                />
              </div>

              {/* Admin Name */}
              <div className="space-y-2">
                <Label htmlFor="adminName" className="text-foreground font-medium flex items-center gap-2">
                  <User className="w-4 h-4 text-primary" />
                  Administrator Name
                </Label>
                <Input
                  id="adminName"
                  name="adminName"
                  type="text"
                  placeholder="e.g., Dr. Amina Ibrahim"
                  value={formData.adminName}
                  onChange={handleChange}
                  className="h-12"
                  required
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground font-medium flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  Official Email Address
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="admin@yourschool.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="h-12"
                  required
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground font-medium flex items-center gap-2">
                  <Lock className="w-4 h-4 text-primary" />
                  Password
                </Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  className="h-12"
                  required
                />
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-foreground font-medium flex items-center gap-2">
                  <Lock className="w-4 h-4 text-primary" />
                  Confirm Password
                </Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="h-12"
                  required
                />
              </div>

              {/* Submit Button */}
              <Button type="submit" variant="hero" size="lg" className="w-full gap-2">
                <GraduationCap className="w-5 h-5" />
                Create School Account
                <ArrowRight className="w-5 h-5" />
              </Button>

              {/* Login Link */}
              <div className="text-center pt-4">
                <p className="text-muted-foreground">
                  Already have an account?{" "}
                  <a href="/login" className="text-primary hover:underline font-medium">
                    Sign in here
                  </a>
                </p>
              </div>
            </form>
          </Card>

          {/* Features */}
          <div className="mt-12 grid sm:grid-cols-3 gap-6">
            {[
              { icon: GraduationCap, text: "Complete School Management" },
              { icon: Building2, text: "Secure Multi-Tenant System" },
              { icon: Mail, text: "Dedicated Support" }
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchoolSignup;
