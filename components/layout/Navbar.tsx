"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NAV_LINKS } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 8);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function scrollToLeadForm() {
    document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-30 bg-paper/95 backdrop-blur transition-shadow duration-200",
        isScrolled && "shadow-sm"
      )}
    >
      <Container className="flex h-16 items-center justify-between md:h-20">
        <a href="#top" className="font-display text-xl font-semibold text-ink">
          Accredian <span className="text-amber-dark">Enterprise</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button variant="primary" size="sm" onClick={scrollToLeadForm}>
            Enquire Now
          </Button>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setIsMobileMenuOpen(true)}
          className="rounded-full p-2 text-ink hover:bg-mist md:hidden"
        >
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
      </Container>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        links={NAV_LINKS}
      />
    </header>
  );
}
