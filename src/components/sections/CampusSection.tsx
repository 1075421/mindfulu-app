import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  MapPin,
  Phone,
  Clock,
  Users,
  BookOpen,
  Heart,
  Shield,
  Search,
  AlertTriangle,
  Navigation,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const campusFeatures = [
  {
    icon: Users,
    title: "Counseling Centers",
    description: "Free confidential sessions with licensed therapists for enrolled students.",
  },
  {
    icon: BookOpen,
    title: "Wellness Workshops",
    description: "Group sessions on stress management, mindfulness, and coping skills.",
  },
  {
    icon: Heart,
    title: "Peer Support",
    description: "Connect with trained student peers who understand your experience.",
  },
  {
    icon: Shield,
    title: "Crisis Intervention",
    description: "24/7 emergency support for urgent mental health situations.",
  },
];

type Campus = {
  name: string;
  college: string;
  location: string;
  state: string;
  phone: string;
  emergencyPhone: string;
  hours: string;
  walkInHours?: string;
  url: string;
  image: string;
};

const campuses: Campus[] = [
  {
    name: "Counseling & Psychological Services (CAPS)",
    college: "UCLA",
    location: "Los Angeles, CA",
    state: "CA",
    phone: "(310) 825-0768",
    emergencyPhone: "(310) 825-9989",
    hours: "Mon–Fri: 8AM–5PM",
    walkInHours: "Mon–Fri: 9AM–4PM",
    url: "https://www.counseling.ucla.edu/",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=300&fit=crop",
  },
  {
    name: "Counseling & Psychological Services (CAPS)",
    college: "Stanford University",
    location: "Stanford, CA",
    state: "CA",
    phone: "(650) 723-3785",
    emergencyPhone: "(650) 723-3785 (press 2)",
    hours: "Mon–Fri: 8:30AM–5PM",
    walkInHours: "Mon–Fri: 10AM–3PM",
    url: "https://vaden.stanford.edu/caps",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=300&fit=crop",
  },
  {
    name: "Counseling & Psychological Services (CAPS)",
    college: "University of Michigan",
    location: "Ann Arbor, MI",
    state: "MI",
    phone: "(734) 764-8312",
    emergencyPhone: "(734) 996-4747",
    hours: "Mon–Fri: 8AM–5PM",
    url: "https://caps.umich.edu/",
    image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=400&h=300&fit=crop",
  },
  {
    name: "Wellness Exchange",
    college: "NYU",
    location: "New York, NY",
    state: "NY",
    phone: "(212) 443-9999",
    emergencyPhone: "(212) 443-9999",
    hours: "24/7 Support Available",
    url: "https://www.nyu.edu/students/health-and-wellness.html",
    image: "https://images.unsplash.com/photo-1568792923760-d70635a89fdc?w=400&h=300&fit=crop",
  },
  {
    name: "Counseling & Psychological Services",
    college: "UC Berkeley",
    location: "Berkeley, CA",
    state: "CA",
    phone: "(510) 642-9494",
    emergencyPhone: "(855) 817-5667",
    hours: "Mon–Fri: 8AM–5PM",
    walkInHours: "Mon–Fri: 10AM–4PM",
    url: "https://uhs.berkeley.edu/caps",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c476?w=400&h=300&fit=crop",
  },
  {
    name: "Counseling Center",
    college: "University of Texas at Austin",
    location: "Austin, TX",
    state: "TX",
    phone: "(512) 471-3515",
    emergencyPhone: "(512) 471-2255",
    hours: "Mon–Fri: 8AM–5PM",
    url: "https://cmhc.utexas.edu/",
    image: "https://images.unsplash.com/photo-1559135197-8a45ea74d367?w=400&h=300&fit=crop",
  },
  {
    name: "Counseling & Psychological Services",
    college: "University of Florida",
    location: "Gainesville, FL",
    state: "FL",
    phone: "(352) 392-1575",
    emergencyPhone: "(352) 392-1575 (press 1)",
    hours: "Mon–Fri: 8AM–5PM",
    url: "https://counseling.ufl.edu/",
    image: "https://images.unsplash.com/photo-1580537659466-0a9bfa916a54?w=400&h=300&fit=crop",
  },
  {
    name: "Counseling & Wellness Center",
    college: "Boston University",
    location: "Boston, MA",
    state: "MA",
    phone: "(617) 353-3569",
    emergencyPhone: "(617) 353-3569",
    hours: "Mon–Fri: 8:30AM–5PM",
    url: "https://www.bu.edu/shs/behavioral-medicine/",
    image: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=400&h=300&fit=crop",
  },
];

const stateNames: Record<string, string> = {
  CA: "California",
  MI: "Michigan",
  NY: "New York",
  TX: "Texas",
  FL: "Florida",
  MA: "Massachusetts",
};

export const CampusSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [locating, setLocating] = useState(false);
  const [detectedState, setDetectedState] = useState<string | null>(null);

  const filteredCampuses = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q && !detectedState) return campuses;

    return campuses.filter((c) => {
      const matchesSearch =
        !q ||
        c.college.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q);

      const matchesLocation = !detectedState || c.state === detectedState;

      return matchesSearch && matchesLocation;
    });
  }, [searchQuery, detectedState]);

  const handleDetectLocation = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&format=json`
          );
          const data = await res.json();
          const stateCode = data.address?.state;
          // Try to match state code from our data
          if (stateCode) {
            const matched = campuses.find(
              (c) =>
                stateNames[c.state]?.toLowerCase() === stateCode.toLowerCase()
            );
            setDetectedState(matched?.state || null);
          }
        } catch {
          // silently fail
        } finally {
          setLocating(false);
        }
      },
      () => setLocating(false)
    );
  };

  return (
    <section id="campus" className="campus-section py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="section-badge">
            <GraduationCap className="w-4 h-4" />
            Campus Support
          </span>
          <h2 className="mt-6 text-2xl sm:text-3xl md:text-4xl font-serif font-semibold">
            Mental Health on Campus
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Find your college's counseling center, emergency contacts, and office hours — all in one place. Not at a college? The Support and Resources pages list help for elementary, middle school, high school, graduate, trade and online students — and for people who aren't in school at all.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-10 sm:mb-16"
        >
          {campusFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
              className="text-center p-4 sm:p-6 rounded-xl bg-secondary/50 border border-border/50 hover:border-sage/30 hover:bg-sage/5 transition-all"
            >
              <div className="w-12 h-12 mx-auto rounded-full bg-sage/15 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-sage-dark" />
              </div>
              <h3 className="font-serif font-semibold text-sm sm:text-lg mb-1 sm:mb-2">{feature.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Search & Location */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mb-10"
        >
          <h3 className="text-lg sm:text-xl font-serif font-semibold text-center mb-4 sm:mb-6">
            Find Your Campus Counseling Center
          </h3>
          <div className="flex flex-col sm:flex-row items-center gap-3 max-w-xl mx-auto">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by college name, city, or state..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setDetectedState(null);
                }}
                className="pl-10"
              />
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleDetectLocation}
              disabled={locating}
              className="gap-2 whitespace-nowrap"
            >
              <Navigation className="w-4 h-4" />
              {locating ? "Detecting..." : "Near Me"}
            </Button>
            {detectedState && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setDetectedState(null)}
                className="text-xs text-muted-foreground"
              >
                Clear filter
              </Button>
            )}
          </div>
          {detectedState && (
            <p className="text-center text-sm text-sage-dark mt-3">
              Showing results near {stateNames[detectedState] || detectedState}
            </p>
          )}
        </motion.div>

        {/* Campus Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12"
        >
          {filteredCampuses.length === 0 ? (
            <div className="text-center py-12">
              <GraduationCap className="w-12 h-12 mx-auto text-muted-foreground/40 mb-4" />
              <p className="text-muted-foreground">
                No campuses found matching "{searchQuery}". Try a different search or browse all resources below.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCampuses.map((campus, index) => (
                <motion.a
                  key={campus.college}
                  href={campus.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="group card-elevated overflow-hidden"
                >
                  {/* Image */}
                  <div className="relative w-full h-40 overflow-hidden">
                    <img
                      src={campus.image}
                      alt={campus.college}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                    <div className="absolute bottom-3 left-4">
                      <h4 className="font-serif font-semibold text-lg text-white drop-shadow-md">
                        {campus.college}
                      </h4>
                      <p className="text-sm text-white/90 drop-shadow-md">
                        {campus.name}
                      </p>
                    </div>
                  </div>

                  {/* Info Grid */}
                  <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex items-start gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-sage mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{campus.location}</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <Phone className="w-4 h-4 text-sage mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{campus.phone}</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <Clock className="w-4 h-4 text-sage mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-muted-foreground">{campus.hours}</span>
                        {campus.walkInHours && (
                          <p className="text-xs text-muted-foreground mt-0.5">
                            Walk-in: {campus.walkInHours}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <AlertTriangle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-xs font-medium text-destructive">Emergency</span>
                        <p className="text-muted-foreground">{campus.emergencyPhone}</p>
                      </div>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          )}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center p-8 rounded-2xl bg-gradient-to-r from-sage/10 to-gold/10 border border-sage/20"
        >
          <h3 className="text-xl font-serif font-semibold mb-3">
            Can't find your campus?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            Most schools, colleges and universities offer free mental health services. Search for your school's counseling center or wellness office.
          </p>
          <Button variant="hero" asChild>
            <a
              href="https://activeminds.org/resource/referral-resources/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Find Campus Resources
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
