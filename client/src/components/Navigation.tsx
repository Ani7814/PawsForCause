import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, PawPrint } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#mission", label: "Mission" },
  { href: "#events", label: "Events" },
  { href: "#join", label: "Get Involved" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a 
          href="#" 
          onClick={(e) => scrollToSection(e, '#hero')}
          className="flex items-center gap-2 group"
        >
          <div className="bg-primary p-2 rounded-full group-hover:rotate-12 transition-transform duration-300">
            <PawPrint className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="text-xl md:text-2xl font-bold font-display text-primary-foreground">
            Paws for a Cause
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-foreground/80 hover:text-primary-foreground font-medium transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all group-hover:w-full" />
            </a>
          ))}
          <a
            href="#join"
            onClick={(e) => scrollToSection(e, '#join')}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2.5 rounded-full font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
          >
            Join Us
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-white border-t border-border shadow-xl p-4 md:hidden flex flex-col gap-4"
            >
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-lg font-medium p-2 hover:bg-muted rounded-lg"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#join"
                onClick={(e) => scrollToSection(e, '#join')}
                className="bg-primary text-primary-foreground text-center p-3 rounded-xl font-bold"
              >
                Join Us
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
