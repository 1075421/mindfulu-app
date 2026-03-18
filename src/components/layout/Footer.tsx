import { Heart, Instagram } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-12 bg-secondary/50 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-sage flex items-center justify-center">
              <Heart className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-serif text-lg font-semibold text-foreground">
              MindfulPath
            </span>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-6 text-sm">
            <a href="#resources" className="text-muted-foreground hover:text-foreground transition-colors">
              Resources
            </a>
            <a href="#videos" className="text-muted-foreground hover:text-foreground transition-colors">
              Videos
            </a>
            <a href="#tips" className="text-muted-foreground hover:text-foreground transition-colors">
              Tips
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </nav>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} MindfulPath. All rights reserved.
          </p>
        </div>

        {/* Connect with us */}
        <div className="mt-8 pt-6 border-t border-border text-center">
          <h3 className="text-lg font-serif font-semibold text-foreground mb-3">Connect With Us</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Follow us on our account <span className="font-semibold text-sage-dark">@yourvoicematters6</span>
          </p>
          <a
            href="https://www.instagram.com/yourvoicematters6/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sage/15 text-sage-dark hover:bg-sage/25 transition-colors"
          >
            <Instagram className="w-5 h-5" />
            <span className="font-medium">Instagram</span>
          </a>
        </div>

        {/* Crisis reminder */}
        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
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
