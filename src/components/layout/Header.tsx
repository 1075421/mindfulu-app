import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Heart, Menu, X } from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Explore", href: "#tools" },
  { label: "Wellness", href: "#wellness" },
  { label: "Resources", href: "#resources" },
  { label: "Videos", href: "#videos" },
  { label: "Tips", href: "#tips" },
  { label: "Support", href: "#support" },
  { label: "Campus", href: "#campus" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const sectionIds = navItems.map((item) => item.href.slice(1));

export const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const onHome = location.pathname === "/";
  const hrefFor = (hash: string) => (onHome ? hash : `/${hash}`);
  const handleNav = (e: React.MouseEvent, hash: string) => {
    if (onHome) return;
    e.preventDefault();
    navigate(`/${hash}`);
  };
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const headerRef = useRef<HTMLElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(140);

  useEffect(() => {
    // Scroll-position based detection: works for sections taller than the
    // viewport (an IntersectionObserver threshold can never be met by those,
    // which caused long sections like "Campus" to be skipped).
    let frame = 0;

    const measure = () => {
      // Measure only the sticky bar row, NOT the whole header: on mobile the
      // expanded nav panel adds height and would push the detection line far
      // down the page, misaligning the active indicator.
      const rect = barRef.current?.getBoundingClientRect();
      offsetRef.current = rect ? rect.bottom + 24 : 140;
    };


    const update = () => {
      frame = 0;
      measure();

      const line = offsetRef.current; // just below the fixed header
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const { top } = el.getBoundingClientRect();
        if (top - line <= 0) current = id;
      }

      // At the very bottom of the page, highlight the last available section
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
        const last = [...sectionIds].reverse().find((id) => document.getElementById(id));
        if (last) current = last;
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // Recompute when the bar row resizes (breakpoint change, font scaling)
    const ro = new ResizeObserver(onScroll);
    if (barRef.current) ro.observe(barRef.current);
    if (headerRef.current) ro.observe(headerRef.current);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);


  return (
    <motion.header
      ref={headerRef}
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-[30px] sm:top-[36px] left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50"
    >
      <div className="container mx-auto px-3 sm:px-4">
        <div ref={barRef} className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <a href={hrefFor("#home")} onClick={(e) => handleNav(e, "#home")} className="flex items-center gap-2 group">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-sage flex items-center justify-center group-hover:scale-105 transition-transform">
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground" />
            </div>
            <span className="font-serif text-lg sm:text-xl font-semibold text-foreground">
              MindfulPath
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <div key={item.label} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-sage/15"
                      transition={{ type: "spring", stiffness: 400, damping: 34, mass: 0.6 }}
                    />
                  )}
                  <Button
                    variant="nav"
                    size="sm"
                    asChild
                    className={
                      "relative z-10 transition-colors " +
                      (isActive ? "text-foreground font-medium hover:bg-transparent" : "")
                    }
                  >
                    <a
                      href={hrefFor(item.href)}
                      onClick={(e) => handleNav(e, item.href)}
                      aria-current={isActive ? "true" : undefined}
                    >
                      {item.label}
                    </a>
                  </Button>
                </div>
              );
            })}
          </nav>

          {/* Theme Toggle (Desktop) */}
          <div className="hidden md:flex">
            <ThemeToggle />
          </div>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-3 border-t border-border/50"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Button
                  key={item.label}
                  variant={activeSection === item.href.slice(1) ? "navActive" : "nav"}
                  className="justify-start h-11"
                  asChild
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <a href={hrefFor(item.href)} onClick={(e) => handleNav(e, item.href)}>
                    {item.label}
                  </a>
                </Button>
              ))}
              <div className="flex items-center justify-between pt-2 mt-1 border-t border-border/50">
                <span className="text-sm text-muted-foreground pl-3">Theme</span>
                <ThemeToggle />
              </div>
            </div>
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
};
