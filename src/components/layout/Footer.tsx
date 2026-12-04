import { Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import { Logo } from "@/components/brand/Logo";
import { BrowserOpeningCounter } from "./BrowserOpeningCounter";

function GmailIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <path d="M2 6.5C2 5.67 2.67 5 3.5 5h17c.83 0 1.5.67 1.5 1.5v11c0 .83-.67 1.5-1.5 1.5h-17C2.67 19 2 18.33 2 17.5v-11Z" fill="#EA4335" />
      <path d="M2 7.2 12 14l10-6.8" stroke="#fff" strokeWidth="1.4" fill="#fff" opacity="0" />
      <path d="M2 6.5C2 5.67 2.67 5 3.5 5h17c.83 0 1.5.67 1.5 1.5L12 13 2 6.5Z" fill="#C5221F" />
      <path d="M2 6.2 12 13l10-6.8v11.3c0 .83-.67 1.5-1.5 1.5h-17C2.67 19 2 18.33 2 17.5V6.2Z" fill="url(#g)" opacity="0" />
      <path d="M2 6.5 12 13l10-6.5v11c0 .83-.67 1.5-1.5 1.5h-17C2.67 19 2 18.33 2 17.5v-11Z" fill="#FBBC04" />
      <path d="M2 6.5 12 13l10-6.5" stroke="#fff" strokeWidth="1.6" />
      <path d="M2 18.5 12 13l10 5.5" stroke="#fff" strokeWidth="1.6" opacity="0" />
      <path d="M2 6.5 12 13l10-6.5v11c0 .83-.67 1.5-1.5 1.5h-17C2.67 19 2 18.33 2 17.5v-11Z" fill="#4285F4" opacity="0.15" />
      <path d="M2 6.5C2 5.67 2.67 5 3.5 5h17c.83 0 1.5.67 1.5 1.5L12 13 2 6.5Z" fill="#EA4335" />
      <path d="M2 17.5 12 11l10 6.5c0 .83-.67 1.5-1.5 1.5h-17C2.67 19 2 18.33 2 17.5Z" fill="#34A853" />
      <path d="M2 6.5 12 13l10-6.5" stroke="#fff" strokeWidth="1.6" />
    </svg>
  );
}

export const Footer = () => {
  return (
    <footer className="py-8 sm:py-12 bg-secondary/50 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-4 sm:gap-6 md:flex-row md:justify-between">
          {/* Logo */}
          <Logo />


          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm" aria-label="Footer">
            <Link to="/learn" className="text-muted-foreground hover:text-foreground transition-colors">
              Learn
            </Link>
            <Link to="/explore" className="text-muted-foreground hover:text-foreground transition-colors">
              Explore
            </Link>
            <Link to="/wellness" className="text-muted-foreground hover:text-foreground transition-colors">
              Wellness
            </Link>
            <Link to="/resources" className="text-muted-foreground hover:text-foreground transition-colors">
              Resources
            </Link>
            <Link to="/blog" className="text-muted-foreground hover:text-foreground transition-colors">
              Blog
            </Link>
            <Link to="/share" className="text-muted-foreground hover:text-foreground transition-colors">
              Share
            </Link>
            <Link to="/faq" className="text-muted-foreground hover:text-foreground transition-colors">
              FAQ
            </Link>
            <Link to="/support" className="text-muted-foreground hover:text-foreground transition-colors">
              Support
            </Link>
            <Link to="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
              Dashboard
            </Link>
            <Link to="/saved" className="text-muted-foreground hover:text-foreground transition-colors">
              Saved
            </Link>
            <Link to="/community" className="text-muted-foreground hover:text-foreground transition-colors">
              Community
            </Link>
            <Link to="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">Privacy</Link>
          </nav>

          {/* Copyright */}
          <p className="text-xs sm:text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} MindfulU. All rights reserved.
          </p>
        </div>

        {/* Connect with us */}
        <div className="mt-6 sm:mt-8 pt-6 border-t border-border text-center">
          <h3 className="text-base sm:text-lg font-serif font-semibold text-foreground mb-2 sm:mb-3">Connect With Us</h3>
          <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
            Follow us on our account <span className="font-semibold text-sage-dark">@yourvoicematters6</span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sage/15 text-sage-dark">
              <Instagram className="w-5 h-5" />
              <span className="font-medium text-sm">Instagram</span>
            </div>
            <a
              href="mailto:ekakshyas@gmail.com"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sage/15 text-sage-dark hover:underline transition-colors"
              aria-label="Email us at ekakshyas@gmail.com"
            >
              <GmailIcon className="w-5 h-5" />
              <span className="font-medium text-sm">ekakshyas@gmail.com</span>
            </a>
          </div>
        </div>

        <BrowserOpeningCounter />

        {/* Crisis reminder */}
        <div className="mt-6 sm:mt-8 pt-6 border-t border-border text-center">
          <p className="text-xs sm:text-sm text-muted-foreground">
            For ages 13+; users under 13 are not permitted. Educational wellness support, not a substitute for professional mental health care. In the US, {" "}
            If you're in crisis, please call or text{" "}
            <a href="tel:988" className="text-sage-dark font-semibold hover:underline">
              988
            </a>{" "}
            for immediate support.
          </p>
        </div>
      </div>
    </footer>
  );
};
