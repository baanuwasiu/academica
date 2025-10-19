import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import { 
  GraduationCap, 
  CheckCircle2,
  BarChart3,
  DollarSign,
  Shield,
  Twitter,
  Facebook,
  Instagram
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

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight animate-fade-in">
              Streamline Your School Operations.{" "}
              <span className="text-primary relative inline-block">
                Maximize Performance.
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

          <div className="space-y-8 max-w-5xl mx-auto">
            {/* Feature Block 1 */}
            <div className="flex flex-col md:flex-row items-start gap-6 p-8 bg-gradient-to-r from-card to-muted/50 rounded-2xl border-2 border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-[var(--shadow-medium)] hover:-translate-x-2">
              <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                <BarChart3 className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  Seamless Result Processing & Aggregation
                </h3>
                <p className="text-muted-foreground text-lg">
                  Instantly process term results, calculate cumulative aggregates, and generate error-free report cards, reducing administrative time.
                </p>
              </div>
            </div>

            {/* Feature Block 2 */}
            <div className="flex flex-col md:flex-row items-start gap-6 p-8 bg-gradient-to-r from-muted/50 to-card rounded-2xl border-2 border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-[var(--shadow-medium)] hover:translate-x-2">
              <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                <DollarSign className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  Usage-Based Billing & Payment Tracking
                </h3>
                <p className="text-muted-foreground text-lg">
                  Manage tuition, track all fees, and automate ledger creation. Our unique usage-based billing ensures cost is tied directly to value.
                </p>
              </div>
            </div>

            {/* Feature Block 3 */}
            <div className="flex flex-col md:flex-row items-start gap-6 p-8 bg-gradient-to-r from-card to-muted/50 rounded-2xl border-2 border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-[var(--shadow-medium)] hover:-translate-x-2">
              <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  Secure, Role-Based Access (Multi-Tenant)
                </h3>
                <p className="text-muted-foreground text-lg">
                  Provide tailored access for Administrators, Teachers, Bursars, and Parents. Each school's data is isolated and secured in its own private environment.
                </p>
              </div>
            </div>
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
      <footer className="py-12 px-4 border-t border-border bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold text-foreground mb-4">Academica</h3>
              <p className="text-muted-foreground mb-4">
                Comprehensive school management solution built specifically for Nigerian educational institutions.
              </p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>12 Lagos Road, Surulere, Lagos, Nigeria</p>
                <p>Email: hello@academica.com</p>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#features" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>

          {/* Social Media & Copyright */}
          <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Academica. All rights reserved. Built for Nigerian Schools by STG Integrated.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5 text-primary" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5 text-primary" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5 text-primary" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
