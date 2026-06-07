import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home",          href: "/" },
  { label: "Services",      href: "/#services" },
  { label: "Who Is This For", href: "/#who-is-this-for" },
  { label: "Approach",      href: "/#approach" },
  { label: "Why Choose Us", href: "/#why-choose-us" },
  { label: "Results",       href: "/#results" },
];

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const location                = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  const handleAnchorClick = (e: React.MouseEvent, href: string) => {
    if (!href.startsWith("/#")) return;
    e.preventDefault();
    const id = href.slice(2);
    if (location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.assign(href);
    }
    setOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-200",
        scrolled
          ? "backdrop-blur-md border-b"
          : "border-b border-transparent"
      )}
      style={scrolled ? {
        background: "hsl(210 22% 95% / 0.92)",
        borderBottomColor: "hsl(214 18% 86%)",
      } : {}}
    >
      <div className="container-enterprise flex items-center justify-between h-16">

        {/* Logo */}
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden xl:flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleAnchorClick(e, item.href)}
              className="px-3 py-1.5 text-sm font-medium text-foreground/55 hover:text-foreground rounded-md transition-colors duration-150 whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden xl:flex items-center">
          <Link
            to="/contact"
            className="inline-flex items-center h-9 rounded-lg bg-accent text-accent-foreground px-5 text-sm font-semibold hover:bg-accent/85 transition-colors duration-150"
          >
            Contact
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="xl:hidden p-1.5 -mr-1 rounded-md text-foreground/65 hover:text-foreground hover:bg-surface transition-colors"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="xl:hidden border-t border-border bg-background/98 backdrop-blur-md">
          <nav className="container-enterprise py-4 flex flex-col">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="px-3 py-2.5 text-sm font-medium text-foreground/65 hover:text-foreground rounded-md transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-4 pt-4 border-t border-border">
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center h-10 w-full rounded-lg bg-accent text-accent-foreground text-sm font-semibold hover:bg-accent/85 transition-colors"
              >
                Contact
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
