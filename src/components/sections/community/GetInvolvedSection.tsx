import { motion } from "framer-motion";
import { Users, GraduationCap, HandHeart, Megaphone, ExternalLink } from "lucide-react";

type Card = {
  icon: typeof Users;
  title: string;
  body: string;
  link?: { label: string; url: string };
};

const cards: Card[] = [
  {
    icon: Users,
    title: "At your school",
    body: "Start or join a wellness club, host a mental health awareness week, or partner with your counseling center on a workshop.",
    link: { label: "Active Minds chapters", url: "https://www.activeminds.org/programs/chapter-network/" },
  },
  {
    icon: GraduationCap,
    title: "Educate yourself & others",
    body: "Take a Mental Health First Aid course, share verified resources in group chats, and learn to spot signs a friend might need support.",
    link: { label: "Mental Health First Aid", url: "https://www.mentalhealthfirstaid.org/" },
  },
  {
    icon: HandHeart,
    title: "Volunteer",
    body: "Peer listening lines, crisis text volunteering, and school or campus chapters all need people. A few hours a month is enough to help someone.",
    link: { label: "NAMI volunteering", url: "https://www.nami.org/volunteer/" },
  },
  {
    icon: Megaphone,
    title: "Advocate",
    body: "Write for your school paper or local blog, push your school for accessible course materials, and stand up for neurodivergent people around you when it counts.",
    link: { label: "JED student advocacy", url: "https://jedfoundation.org/students/" },
  },
];

export const GetInvolvedSection = () => {
  return (
    <section id="get-involved" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 max-w-2xl mx-auto"
        >
          <span className="section-badge">Get Involved</span>
          <h2 className="mt-6 text-3xl md:text-4xl font-serif font-semibold">
            Small actions, real impact
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Ways to support mental health awareness in your community — no fundraising,
            no pressure, just learning and showing up.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {cards.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card-elevated p-6"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-sage/15 flex items-center justify-center">
                  <c.icon className="w-5 h-5 text-sage-dark" />
                </div>
                <h3 className="font-serif text-xl font-semibold">{c.title}</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">{c.body}</p>
              {c.link && (
                <a
                  href={c.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-sage-dark hover:text-sage transition-colors"
                >
                  Learn more: {c.link.label}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </motion.article>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted-foreground max-w-xl mx-auto">
          External links are shared for educational purposes only. MindfulU is not affiliated
          with these organizations and does not solicit donations.
        </p>
      </div>
    </section>
  );
};
