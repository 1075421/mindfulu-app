import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import Index from "./pages/Index";
import Learn from "./pages/Learn";
import Explore from "./pages/Explore";
import Wellness from "./pages/Wellness";
import Resources from "./pages/Resources";
import Support from "./pages/Support";
import Dashboard from "./pages/Dashboard";
import Auth from "./pages/Auth";
import SavedResources from "./pages/SavedResources";
import Community from "./pages/Community";
import FAQ from "./pages/FAQ";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import PeerSupport from "./pages/PeerSupport";
import Share from "./pages/Share";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import { AccessibilityProvider } from "./hooks/use-accessibility";
import { useAccessibility } from "./hooks/use-accessibility";
import Privacy from "./pages/Privacy";
import { NativeLinkHandler } from "./components/NativeLinkHandler";

const queryClient = new QueryClient();

const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

const pageTransition = {
  duration: 0.25,
  ease: "easeInOut" as const,
};

const AnimatedRoutes = () => {
  const location = useLocation();
  const { reducedMotion } = useAccessibility();
  return (
    <MotionConfig reducedMotion={reducedMotion ? "always" : "user"}>
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={pageTransition}
        className="min-h-screen"
      >
        <Routes location={location}>
          <Route path="/" element={<Index />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/wellness" element={<Wellness />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/support" element={<Support />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/saved" element={<SavedResources />} />
          <Route path="/community" element={<Community />} />
          <Route path="/peer-support" element={<PeerSupport />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/share" element={<Share />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
    </MotionConfig>
  );
};

const App = () => (
  <div data-lov-no-capture data-private data-lovable-mask>
  <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
    <AccessibilityProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <NativeLinkHandler />
            <AnimatedRoutes />
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </AccessibilityProvider>
  </ThemeProvider>
  </div>
);

export default App;
