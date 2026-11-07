import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Learn", to: "/learn" },
  { label: "Explore", to: "/explore" },
  { label: "Wellness", to: "/wellness" },
  { label: "Resources", to: "/resources" },
  { label: "Support", to: "/support" },
  { label: "FAQ", to: "/faq" },
  { label: "Dashboard", to: "/dashboard" },
  { label: "Team", to: "/about", ariaLabel: "Meet the Team" },
];

export const Header = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  useEffect(() => { setMobileMenuOpen(false); }, [location.pathname]);
  useEffect(() => {
    if (!mobileMenuOpen) return;
    menu.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMobileMenuOpen(false); toggle.current?.focus(); }
      if (event.key === "Tab") {
        const controls = menu.current?.querySelectorAll<HTMLElement>('a, button');
        const first = controls?.[0]; const last = controls?.[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); toggle.current?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); toggle.current?.focus(); }
        else if (!event.shiftKey && document.activeElement === toggle.current) { event.preventDefault(); first?.focus(); }
        else if (event.shiftKey && document.activeElement === toggle.current) { event.preventDefault(); last?.focus(); }
      }
    };
    document.addEventListener("keydown", key);
    return () => { document.body.style.overflow = previous; document.removeEventListener("keydown", key); };
  }, [mobileMenuOpen]);

  const isActive = (to: string) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="app-header fixed left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50"
    >
      <div className="container mx-auto px-3 sm:px-4">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <Link to="/" className="flex items-center group" aria-label="MindfulU home">
            <Logo
              markClassName="h-8 w-10 sm:h-9 sm:w-11 group-hover:scale-105 transition-transform"
              textClassName="text-lg sm:text-xl"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-0.5 lg:gap-1" aria-label="Main">
            {navItems.map((item) => {
              const active = isActive(item.to);
              return (
                <div key={item.label} className="relative">
                  {active && (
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
                      "relative z-10 transition-colors px-2 lg:px-4 text-[13px] lg:text-sm " +
                      (active ? "text-foreground font-medium hover:bg-transparent" : "")
                    }
                  >
                    <Link
                      to={item.to}
                      aria-current={active ? "page" : undefined}
                      aria-label={"ariaLabel" in item ? item.ariaLabel : undefined}
                    >
                      {item.label}
                    </Link>
                  </Button>
                </div>
              );
            })}
          </nav>

          <div className="hidden md:flex">
            <ThemeToggle />
          </div>

          <Button
            ref={toggle}
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <motion.nav
            ref={menu}
            id="mobile-navigation"
            initial={false}
            className="mobile-menu md:hidden py-3 border-t border-border/50 bg-background"
            aria-label="Main"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Button
                  key={item.label}
                  variant={isActive(item.to) ? "navActive" : "nav"}
                  className="justify-start h-11"
                  asChild
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Link to={item.to} aria-current={isActive(item.to) ? "page" : undefined}>
                    {item.label}
                  </Link>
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
