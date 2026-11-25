import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { AmisLockup } from "@/components/brand/AmisMark";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <AmisLockup subtitle="for AMIS member schools" light compact />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/#features" className="text-foreground/80 hover:text-primary transition-colors duration-200 font-medium">
              What it does
            </Link>
            <Link to="/parent" className="text-foreground/80 hover:text-primary transition-colors duration-200 font-medium">
              Parent portal
            </Link>
            <Link to="/#pricing" className="text-foreground/80 hover:text-primary transition-colors duration-200 font-medium">
              Pricing
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link to="/parent">
              <Button variant="outline" size="default">
                Parent portal
              </Button>
            </Link>
            <Link to="/staff-login">
              <Button variant="default" size="default">
                School sign-in
              </Button>
            </Link>
          </div>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-accent transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <Link to="/#features" className="text-foreground/80 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
              What it does
            </Link>
            <Link to="/parent" className="text-foreground/80 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
              Parent portal
            </Link>
            <Link to="/#pricing" className="text-foreground/80 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
              Pricing
            </Link>
            <div className="flex flex-col gap-2 pt-4 border-t border-border">
              <Link to="/parent" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="outline" size="default" className="w-full">
                  Parent portal
                </Button>
              </Link>
              <Link to="/staff-login" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="default" size="default" className="w-full">
                  School sign-in
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
