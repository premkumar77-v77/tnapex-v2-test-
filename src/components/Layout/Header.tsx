import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const homeDropdownItems = [
    { label: "About Us", path: "/about" },
    { label: "Objectives", path: "/objectives" },
    { label: "Organogram", path: "/organogram" },
    { label: "Board Members", path: "/board-members" },
    { label: "TNAPEx Officials", path: "/tnapex-officials" },
  ];

  const schemesDropdownItems = [
    { label: "PMFME", path: "/schemes/pmfme" },
    { label: "Moringa Export Zone", path: "/schemes/moringa" },
    { label: "TN – Agro Industrial Corridor", path: "/schemes/corridor" },
    { label: "RAMP – Transformation of Food Processing Sector", path: "/schemes/ramp" },
    { label: "Cluster Development Program", path: "/schemes/cluster" },
    { label: "Infrastructures", path: "/schemes/infrastructure" },
    { label: "Tamil Nadu Food Processing Policy, 2018", path: "/schemes/policy" },
  ];

  const tendersDropdownItems = [
    { label: "Expression of Interest", path: "/tenders/eoi" },
    { label: "Active Tenders", path: "/tenders/active" },
  ];

  return (
    <header className="bg-primary text-primary-foreground shadow-lg sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-secondary text-secondary-foreground py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <span>Tamil Nadu Food Processing and Agri Export Promotion Corporation</span>
            <div className="hidden md:flex items-center space-x-4">
              <span>📧 info@tnapex.gov.in</span>
              <span>📞 +91-44-28416346</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
              <span className="text-secondary-foreground font-bold text-xl">TN</span>
            </div>
            <div>
              <h1 className="text-xl font-bold">TNAPEx</h1>
              <p className="text-sm opacity-90">Food Processing & Agri Export</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-primary-foreground hover:bg-primary/80">
                  Home <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-card border border-border">
                {homeDropdownItems.map((item) => (
                  <DropdownMenuItem key={item.path} asChild>
                    <Link to={item.path} className="w-full">
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-primary-foreground hover:bg-primary/80">
                  Ongoing Schemes <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-card border border-border">
                {schemesDropdownItems.map((item) => (
                  <DropdownMenuItem key={item.path} asChild>
                    <Link to={item.path} className="w-full">
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" className="text-primary-foreground hover:bg-primary/80" asChild>
              <Link to="/upcoming-events">Upcoming Events</Link>
            </Button>

            <Button variant="ghost" className="text-primary-foreground hover:bg-primary/80" asChild>
              <Link to="/useful-links">Useful Links</Link>
            </Button>

            <Button variant="ghost" className="text-primary-foreground hover:bg-primary/80" asChild>
              <Link to="/events-organized">Events Organized</Link>
            </Button>

            <Button variant="ghost" className="text-primary-foreground hover:bg-primary/80" asChild>
              <Link to="/careers">Careers</Link>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-primary-foreground hover:bg-primary/80">
                  Tenders <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-card border border-border">
                {tendersDropdownItems.map((item) => (
                  <DropdownMenuItem key={item.path} asChild>
                    <Link to={item.path} className="w-full">
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" className="text-primary-foreground hover:bg-primary/80" asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            className="lg:hidden text-primary-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t border-primary-foreground/20">
            <div className="space-y-2 pt-4">
              {homeDropdownItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="block py-2 px-4 hover:bg-primary/80 rounded"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="border-t border-primary-foreground/20 my-2"></div>
              <Link
                to="/upcoming-events"
                className="block py-2 px-4 hover:bg-primary/80 rounded"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Upcoming Events
              </Link>
              <Link
                to="/useful-links"
                className="block py-2 px-4 hover:bg-primary/80 rounded"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Useful Links
              </Link>
              <Link
                to="/events-organized"
                className="block py-2 px-4 hover:bg-primary/80 rounded"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Events Organized
              </Link>
              <Link
                to="/careers"
                className="block py-2 px-4 hover:bg-primary/80 rounded"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Careers
              </Link>
              <Link
                to="/contact"
                className="block py-2 px-4 hover:bg-primary/80 rounded"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact Us
              </Link>
              <div className="border-t border-primary-foreground/20 my-2"></div>
              {schemesDropdownItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="block py-2 px-4 hover:bg-primary/80 rounded"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="border-t border-primary-foreground/20 my-2"></div>
              <div className="px-4 py-2 text-sm font-semibold text-primary-foreground/80">Tenders</div>
              {tendersDropdownItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="block py-2 px-4 hover:bg-primary/80 rounded"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;