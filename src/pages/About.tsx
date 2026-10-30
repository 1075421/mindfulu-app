import { Link } from "react-router-dom";
import { Instagram, Mail, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageLayout } from "@/components/layout/PageLayout";
import { LogoMark } from "@/components/brand/Logo";

const story = [
  "MindfulU began as a team research project in Sewa International's Design to Lead (DTL) program, where we studied a social issue affecting underserved communities: the lack of access to mental health resources.",
  "As we dug in, a pattern kept showing up. People in these communities often struggle to find accessible mental health information, educational resources, and support systems — not because the help doesn't exist, but because they don't know where to begin.",
  "We wanted to make those resources easier to reach, especially for someone who has never had a starting point. That research became MindfulU: a mental health awareness web application built to make support and educational resources more accessible.",
  "As the technology and app development lead, I helped turn our research into a working platform — guided breathing exercises, journaling, educational TED Talks, a mental health resource library, and information about where to seek additional support.",
  "What started as a DTL research project became something real that we could share with others. The goal was to help break down barriers to mental health awareness and encourage people to prioritize their well-being, regardless of their background or access to traditional resources.",
];

const highlights = [
  {
    icon: MapPin,
    title: "Where I'm based",
    body: "I'm a senior at John Champe High School.",
  },
  {
    icon: Sparkles,
    title: "What I'm interested in",
    body: "Civil engineering, technology, and using innovation to solve real-world problems.",
  },
  {
    icon: Mail,
    title: "My role in MindfulU",
    body: "Technology and app development lead — I helped turn our team's research into a working platform.",
  },
];

const About = () => (
  <PageLayout
    title="About the Founder — Ekakshya Singh | MindfulU"
    description="Meet Ekakshya Singh, the student founder behind MindfulU, and learn how a Sewa International Design to Lead research project on mental health access became this platform."
    path="/about"
    eyebrow="About the founder"
    heading="Ekakshya Singh"
    intro="Student founder of MindfulU. What started as a research project on mental health access in underserved communities became this platform."
  >
    {/* Story */}
    <section className="container mx-auto px-4 py-8" aria-labelledby="story-heading">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3">
          <LogoMark className="h-8 w-10" />
          <h2 id="story-heading" className="text-2xl sm:text-3xl font-serif font-semibold">
            Why MindfulU exists
          </h2>
        </div>
        <div className="mt-5 space-y-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
          {story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>

    {/* Background */}
    <section className="container mx-auto px-4 py-8" aria-labelledby="background-heading">
      <div className="max-w-3xl mx-auto">
        <h2 id="background-heading" className="text-2xl sm:text-3xl font-serif font-semibold">
          A little background
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {highlights.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-2xl border border-border bg-card p-5 text-left"
            >
              <Icon className="w-5 h-5 text-sage" aria-hidden="true" />
              <h3 className="mt-3 font-serif font-semibold text-foreground">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* What MindfulU is and isn't */}
    <section className="container mx-auto px-4 py-8" aria-labelledby="scope-heading">
      <div className="max-w-3xl mx-auto rounded-2xl border border-border bg-card p-6">
        <h2 id="scope-heading" className="text-xl sm:text-2xl font-serif font-semibold">
          What MindfulU is — and what it isn't
        </h2>
        <p className="mt-3 text-sm sm:text-base text-muted-foreground">
          MindfulU is educational wellness support: guided exercises, journaling, mood
          check-ins, a resource library, and links to campus and independent crisis services.
          It is not medical care, therapy, or a crisis-response service, and it is not a
          substitute for a licensed professional. If you're struggling, your campus counseling
          center is a good first stop.
        </p>
        <p className="mt-3 text-sm sm:text-base text-muted-foreground">
          Journal entries, mood check-ins and saved resources stay in this browser or app —
          they are not uploaded by MindfulU, and they are not encrypted or password-protected,
          so anyone using the same device may be able to see them. Anonymous peer stories are
          the one exception: they are stored online and reviewed before anything is published.
        </p>
      </div>
    </section>

    {/* Contact */}
    <section className="container mx-auto px-4 py-8" aria-labelledby="contact-heading">
      <div className="max-w-3xl mx-auto rounded-2xl border border-border bg-card p-6 text-center">
        <h2 id="contact-heading" className="text-xl sm:text-2xl font-serif font-semibold">
          Get in touch
        </h2>
        <p className="mt-2 text-sm sm:text-base text-muted-foreground">
          Questions, resource suggestions, story concerns, or feedback on the platform are all
          welcome. Please don't email urgent crisis information — email isn't monitored, and no
          reply time is guaranteed.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <Button asChild>
            <a href="mailto:ekakshyas@gmail.com" aria-label="Email Ekakshya at ekakshyas@gmail.com">
              <Mail className="w-4 h-4" aria-hidden="true" />
              ekakshyas@gmail.com
            </a>
          </Button>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sage/15 text-sage-dark">
            <Instagram className="w-5 h-5" aria-hidden="true" />
            <span className="font-medium text-sm">@yourvoicematters6</span>
          </div>
        </div>
        <p className="mt-4 text-xs sm:text-sm text-muted-foreground">
          In the US, call or text{" "}
          <a href="tel:988" className="text-sage-dark font-semibold hover:underline">
            988
          </a>{" "}
          for the Suicide &amp; Crisis Lifeline, 24/7.
        </p>
      </div>
    </section>

    {/* Next steps */}
    <section className="container mx-auto px-4 py-8 pb-14">
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-border bg-secondary/40 p-6">
        <div className="flex-1">
          <h2 className="text-lg font-serif font-semibold">Start with the basics</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Try a guided exercise, browse the resource library, or read what other students
            have shared.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline">
            <Link to="/wellness">Wellness tools</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/resources">Resources</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/peer-support">Peer support</Link>
          </Button>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default About;
