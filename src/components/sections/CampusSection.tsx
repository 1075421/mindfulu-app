import { motion } from "framer-motion";
import { GraduationCap, MapPin, Phone, Clock, Users, BookOpen, Heart, Shield } from "lucide-react";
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

const campuses = [
  {
    name: "UCLA Counseling & Psychological Services",
    location: "Los Angeles, CA",
    phone: "(310) 825-0768",
    hours: "Mon-Fri: 8AM-5PM",
    url: "https://www.counseling.ucla.edu/",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=300&fit=crop",
  },
  {
    name: "Stanford Counseling & Psychological Services",
    location: "Stanford, CA",
    phone: "(650) 723-3785",
    hours: "Mon-Fri: 8:30AM-5PM",
    url: "https://vaden.stanford.edu/caps",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=300&fit=crop",
  },
  {
    name: "University of Michigan CAPS",
    location: "Ann Arbor, MI",
    phone: "(734) 764-8312",
    hours: "Mon-Fri: 8AM-5PM",
    url: "https://caps.umich.edu/",
    image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=400&h=300&fit=crop",
  },
  {
    name: "NYU Wellness Exchange",
    location: "New York, NY",
    phone: "(212) 443-9999",
    hours: "24/7 Support Available",
    url: "https://www.nyu.edu/students/health-and-wellness.html",
    image: "https://images.unsplash.com/photo-1568792923760-d70635a89fdc?w=400&h=300&fit=crop",
  },
];

export const CampusSection = () => {
  return (
    <section id="campus" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="section-badge">
            <GraduationCap className="w-4 h-4" />
            Campus Support
          </span>
          <h2 className="mt-6 text-3xl md:text-4xl font-serif font-semibold">
            Mental Health on Campus
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Universities and colleges offer dedicated mental health services to support student well-being throughout their academic journey.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {campusFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
              className="text-center p-6 rounded-xl bg-secondary/50 border border-border/50 hover:border-sage/30 hover:bg-sage/5 transition-all"
            >
              <div className="w-12 h-12 mx-auto rounded-full bg-sage/15 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-sage-dark" />
              </div>
              <h3 className="font-serif font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Campus Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12"
        >
          <h3 className="text-xl font-serif font-semibold text-center mb-8">
            Featured Campus Counseling Centers
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {campuses.map((campus, index) => (
              <motion.a
                key={campus.name}
                href={campus.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                className="group card-elevated overflow-hidden flex flex-col sm:flex-row"
              >
                {/* Image */}
                <div className="relative w-full sm:w-40 h-40 sm:h-auto flex-shrink-0 overflow-hidden">
                  <img
                    src={campus.image}
                    alt={campus.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/20" />
                </div>

                {/* Content */}
                <div className="p-5 flex-1">
                  <h4 className="font-serif font-semibold text-lg group-hover:text-sage-dark transition-colors line-clamp-2">
                    {campus.name}
                  </h4>
                  
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 text-sage" />
                      <span>{campus.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="w-4 h-4 text-sage" />
                      <span>{campus.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 text-sage" />
                      <span>{campus.hours}</span>
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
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
            Most colleges and universities offer free mental health services. Search for your school's counseling center or wellness office.
          </p>
          <Button variant="hero" asChild>
            <a 
              href="https://www.activeminds.org/about-mental-health/be-there/find-help-now/" 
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
