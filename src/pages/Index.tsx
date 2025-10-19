import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import { 
  GraduationCap, 
  Users, 
  FileText, 
  DollarSign, 
  BarChart3, 
  Shield,
  CheckCircle2,
  Star
} from "lucide-react";
import { Link } from "react-router-dom";
import student1 from "@/assets/student-1.jpg";
import student2 from "@/assets/student-2.jpg";
import student3 from "@/assets/student-3.jpg";
import student4 from "@/assets/student-4.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-[var(--gradient-hero)] -z-10" />
        
        {/* Decorative Elements */}
        <div className="absolute top-40 left-10 w-20 h-20 opacity-20">
          <div className="grid grid-cols-3 gap-2">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="w-2 h-2 rounded-full bg-primary animate-pulse" 
                style={{ animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
        </div>

        <div className="absolute bottom-20 right-10 w-16 h-16 opacity-20">
          <svg viewBox="0 0 100 100" className="text-primary">
            <path d="M50 10 L90 90 L10 50 Z" fill="currentColor" />
          </svg>
        </div>

        <div className="container mx-auto max-w-7xl relative">
          <div className="text-center max-w-4xl mx-auto relative">
            {/* Profile Images - Positioned Around Title */}
            <div className="hidden lg:block">
              <img 
                src={student1} 
                alt="Student" 
                className="absolute -left-32 top-0 w-32 h-32 rounded-full object-cover border-4 border-background shadow-lg animate-fade-in"
              />
              <img 
                src={student2} 
                alt="Student" 
                className="absolute -right-32 top-0 w-32 h-32 rounded-full object-cover border-4 border-background shadow-lg animate-fade-in"
                style={{ animationDelay: "0.2s" }}
              />
              <img 
                src={student3} 
                alt="Student" 
                className="absolute -left-40 bottom-10 w-28 h-28 rounded-full object-cover border-4 border-background shadow-lg animate-fade-in"
                style={{ animationDelay: "0.4s" }}
              />
              <img 
                src={student4} 
                alt="Student" 
                className="absolute -right-40 bottom-10 w-28 h-28 rounded-full object-cover border-4 border-background shadow-lg animate-fade-in"
                style={{ animationDelay: "0.6s" }}
              />
            </div>

            {/* Verified Badge */}
            <div className="inline-flex items-center gap-2 bg-accent rounded-full px-4 py-2 mb-6 animate-fade-in">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Verified Platform</span>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight animate-fade-in">
              Your Path to Educational{" "}
              <span className="text-primary relative inline-block">
                Excellence
                <svg 
                  className="absolute -bottom-2 left-0 w-full" 
                  height="8" 
                  viewBox="0 0 200 8" 
                  fill="none"
                >
                  <path 
                    d="M0 4C50 1 150 7 200 4" 
                    stroke="currentColor" 
                    strokeWidth="3"
                    className="text-primary"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Manage your school's operations seamlessly - from student registration to exam records, finances to staff management. Built for Nigerian institutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <Link to="/school-signup">
                <Button variant="hero" size="lg" className="gap-2 w-full sm:w-auto">
                  <GraduationCap className="w-5 h-5" />
                  Register Your School
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Everything Your School Needs
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive school management solution designed specifically for Nigerian educational institutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Users,
                title: "Student Management",
                description: "Register, track, and manage student records with ease. Complete enrollment and profile management."
              },
              {
                icon: DollarSign,
                title: "Financial Management",
                description: "Track fees, payments, and generate financial reports. Transparent and organized accounting."
              },
              {
                icon: FileText,
                title: "Exam & Records",
                description: "Manage exams, grades, and academic records. Generate report cards and transcripts instantly."
              },
              {
                icon: Users,
                title: "Staff Management",
                description: "Handle staff profiles, attendance, and payroll. Complete HR solution for your institution."
              },
              {
                icon: BarChart3,
                title: "Analytics & Reports",
                description: "Gain insights with detailed analytics and automated reports for better decision making."
              },
              {
                icon: Shield,
                title: "Multi-Tenant Security",
                description: "Each school has its own secure, isolated environment. Your data is protected and private."
              }
            ].map((feature, index) => (
              <Card 
                key={index}
                className="p-6 hover:shadow-[var(--shadow-medium)] transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/20 bg-card"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Built for Nigerian Schools
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Academica understands the unique needs of Nigerian educational institutions. 
                From primary schools to tertiary institutions, we provide the tools you need to 
                manage your operations efficiently.
              </p>
              <div className="space-y-4">
                {[
                  "Easy student enrollment and management",
                  "Comprehensive financial tracking",
                  "Exam and result management",
                  "Staff payroll and attendance",
                  "Parent portal access",
                  "Mobile-friendly interface"
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <Card className="p-8 bg-gradient-to-br from-primary/10 to-secondary/10 border-2">
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-primary mb-2">1000+</div>
                    <div className="text-muted-foreground">Schools Trust Us</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-foreground mb-1">50K+</div>
                      <div className="text-sm text-muted-foreground">Active Students</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-foreground mb-1">5K+</div>
                      <div className="text-sm text-muted-foreground">Teachers</div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-secondary text-secondary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Transform Your School?
          </h2>
          <p className="text-lg text-secondary-foreground/80 mb-8">
            Join hundreds of Nigerian schools already using Academica to streamline their operations
          </p>
          <Link to="/school-signup">
            <Button variant="hero" size="lg" className="gap-2 bg-background text-foreground hover:bg-background/90">
              <GraduationCap className="w-5 h-5" />
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="container mx-auto max-w-7xl text-center text-muted-foreground">
          <p>&copy; 2024 Academica. All rights reserved. Built for Nigerian Schools.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
