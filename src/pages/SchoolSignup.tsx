import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import Navbar from "@/components/Navbar";
import { GraduationCap, Building2, User, Mail, Lock, ArrowRight, ArrowLeft, Phone, MapPin, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

type StepKey = 1 | 2 | 3;

const steps = [
  { id: 1, title: "School Info", icon: Building2 },
  { id: 2, title: "Administrator", icon: User },
  { id: 3, title: "Account Security", icon: Lock },
];

const SchoolSignup = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<StepKey>(1);
  const [formData, setFormData] = useState({
    schoolName: "",
    schoolPhone: "",
    schoolState: "",
    adminName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateStep = (s: StepKey) => {
    if (s === 1) {
      if (!formData.schoolName || !formData.schoolPhone || !formData.schoolState) {
        toast.error("Please fill in all school details");
        return false;
      }
    }
    if (s === 2) {
      if (!formData.adminName || !formData.email) {
        toast.error("Please fill in administrator details");
        return false;
      }
    }
    if (s === 3) {
      if (!formData.password || formData.password.length < 8) {
        toast.error("Password must be at least 8 characters");
        return false;
      }
      if (formData.password !== formData.confirmPassword) {
        toast.error("Passwords do not match");
        return false;
      }
    }
    return true;
  };

  const next = () => {
    if (!validateStep(step)) return;
    if (step < 3) setStep((step + 1) as StepKey);
  };

  const back = () => {
    if (step > 1) setStep((step - 1) as StepKey);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;
    toast.success(`Welcome to Academica, ${formData.schoolName}!`);
    setTimeout(() => navigate("/login"), 1500);
  };

  const progress = (step / 3) * 100;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <div className="flex-1 pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
              <Building2 className="w-7 h-7 text-primary" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
              Register Your School
            </h1>
            <p className="text-muted-foreground">
              Quick onboarding — additional documentation is handled inside the app.
            </p>
          </div>

          {/* Stepper */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              {steps.map((s) => {
                const active = step === s.id;
                const done = step > s.id;
                const Icon = done ? CheckCircle2 : s.icon;
                return (
                  <div key={s.id} className="flex-1 flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                        active
                          ? "bg-primary text-primary-foreground border-primary"
                          : done
                          ? "bg-primary/10 text-primary border-primary"
                          : "bg-muted text-muted-foreground border-border"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`text-xs mt-2 font-medium ${active ? "text-primary" : "text-muted-foreground"}`}>
                      {s.title}
                    </span>
                  </div>
                );
              })}
            </div>
            <Progress value={progress} className="h-1" />
          </div>

          <Card className="p-6 sm:p-8 shadow-[var(--shadow-medium)]">
            <form onSubmit={handleSubmit} className="space-y-5">
              {step === 1 && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="schoolName" className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-primary" /> School Name
                    </Label>
                    <Input id="schoolName" name="schoolName" placeholder="e.g., Bright Future Academy"
                      value={formData.schoolName} onChange={handleChange} className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="schoolPhone" className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-primary" /> School Phone
                    </Label>
                    <Input id="schoolPhone" name="schoolPhone" placeholder="e.g., +234 801 234 5678"
                      value={formData.schoolPhone} onChange={handleChange} className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="schoolState" className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" /> State / Location
                    </Label>
                    <Input id="schoolState" name="schoolState" placeholder="e.g., Lagos"
                      value={formData.schoolState} onChange={handleChange} className="h-12" />
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="adminName" className="flex items-center gap-2">
                      <User className="w-4 h-4 text-primary" /> Administrator Name
                    </Label>
                    <Input id="adminName" name="adminName" placeholder="e.g., Dr. Amina Ibrahim"
                      value={formData.adminName} onChange={handleChange} className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-primary" /> Official Email
                    </Label>
                    <Input id="email" name="email" type="email" placeholder="admin@yourschool.com"
                      value={formData.email} onChange={handleChange} className="h-12" />
                    <p className="text-xs text-muted-foreground">
                      Your school's domain will be used to identify staff and parent logins.
                    </p>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="password" className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-primary" /> Password
                    </Label>
                    <Input id="password" name="password" type="password" placeholder="Minimum 8 characters"
                      value={formData.password} onChange={handleChange} className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-primary" /> Confirm Password
                    </Label>
                    <Input id="confirmPassword" name="confirmPassword" type="password" placeholder="Re-enter password"
                      value={formData.confirmPassword} onChange={handleChange} className="h-12" />
                  </div>
                </>
              )}

              <div className="flex items-center justify-between gap-3 pt-2">
                <Button type="button" variant="outline" onClick={back} disabled={step === 1} className="gap-2">
                  <ArrowLeft className="w-4 h-4" /> Back
                </Button>

                {step < 3 ? (
                  <Button type="button" onClick={next} variant="hero" className="gap-2">
                    Continue <ArrowRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button type="submit" variant="hero" className="gap-2">
                    <GraduationCap className="w-5 h-5" /> Create Account
                  </Button>
                )}
              </div>

              <div className="text-center pt-2">
                <p className="text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <a href="/login" className="text-primary hover:underline font-medium">Sign in</a>
                </p>
              </div>
            </form>
          </Card>
        </div>
      </div>

      <footer className="border-t border-border py-6 px-4 bg-muted/30">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Academica. All rights reserved. Built for Nigerian Schools by STG Integrated.
        </div>
      </footer>
    </div>
  );
};

export default SchoolSignup;
