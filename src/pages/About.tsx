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

const team = [
  {
    name: "Ekakshya Singh",
    role: "Founder · Technology & app development lead",
    school: "Senior, John Champe High School",
    bio: "I started MindfulU as part of Sewa International's Design to Lead program, where our team researched why mental health support is so hard to reach in underserved communities. I led the technology and app development side, turning that research into a working platform with guided exercises, journaling, mood check-ins, and a resource library.",
  },
  {
    name: "Abhiram Kasba",
    role: "Team member",
    school: "Freshman, James Madison University",
    bio: "My name is Abhiram, and I'm a freshman at James Madison University. I joined this organization to help others, gain experience, and connect with people, and so far, it's been amazing. Since joining, I've really come to see how lucky we are in life and how the good things we have shouldn't be taken for granted. This organization made me realize how many problems exist in the world, even in places close to us. I'm really glad my team and I are doing our best to make a difference by raising awareness about mental health. So far, my team and I have done a great job helping me create this amazing website.",
  },
  {
    name: "Chanasya Joshi",
    role: "Team member",
    school: "Junior, John Champe / AOS",
    bio: "I am a junior at John Champe/AOS. When I first joined this group, I was skeptical about how far-reaching our project could become. However, through teamwork and dedicated research, we've achieved our goal of raising awareness about mental health issues in school settings. While our website has primarily made an impact at the local level, I'm excited to see where it leads us next. This experience has shown me that even small initiatives can spark meaningful change, and I'm proud to have been a part of it.",
  },
  {
    name: "Akshay",
    role: "Team member",
    school: "Junior, high school",
    bio: "Hi, I'm Akshay, a junior in high school, and I helped create this website as a way to help others who are going through difficult times. Whether it's struggling with mental health, adjusting to a new place, or just feeling overwhelmed, I wanted to build a space where people can share their stories and feel supported. So far, I've learned how powerful it can be to simply listen and connect with others. Sometimes, knowing you're not alone is the first step toward healing. This site is here to remind everyone that their experiences matter and that there's always someone who cares. This website is made only because of an amazing organization which put me through many experiences and helped everyone in it understand what goes on around the area in which we have to step in and help.",
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const About = () => (
  <PageLayout
    title="Meet the Team — Ekakshya Singh & the MindfulU Student Team | MindfulU"
    description="Meet the student team behind MindfulU: founder Ekakshya Singh, Abhiram Kasba, Chanasya Joshi, and Akshay — and how a Sewa International Design to Lead research project became this mental health awareness platform."
    path="/about"
    eyebrow="Meet the team"
    heading="Meet the team"
    intro="MindfulU was built by students, and it's for high school students and older (ages 13+). Here's who we are, why we started it, and what we hope it does for you."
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

    {/* Team */}
    <section className="container mx-auto px-4 py-8" aria-labelledby="team-heading">
      <div className="max-w-3xl mx-auto">
        <h2 id="team-heading" className="text-2xl sm:text-3xl font-serif font-semibold">
          The people behind it
        </h2>
        <p className="mt-2 text-sm sm:text-base text-muted-foreground">
          Everyone here is a student who joined Sewa International's Design to Lead program to
          raise awareness about mental health.
        </p>
        <div className="mt-6 space-y-5">
          {team.map((member) => (
            <article
              key={member.name}
              className="rounded-2xl border border-border bg-card p-5 sm:p-6"
            >
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="shrink-0 w-12 h-12 rounded-full bg-sage/15 text-sage-dark flex items-center justify-center font-serif font-semibold"
                >
                  {initials(member.name)}
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-serif font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-sage-dark">{member.role}</p>
                  <p className="mt-0.5 text-xs sm:text-sm text-muted-foreground">{member.school}</p>
                </div>
              </div>
              <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                {member.bio}
              </p>
            </article>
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
          check-ins, a resource library, and links to school, campus and independent crisis services.
          It is not medical care, therapy, or a crisis-response service, and it is not a
          substitute for a licensed professional. If you're struggling, your school or campus
          counseling service is a good first stop.
        </p>
        <p className="mt-3 text-sm sm:text-base text-muted-foreground">
          Journal entries, mood check-ins and saved resources stay in this browser or app —
          they are not uploaded by MindfulU, and they are not encrypted or password-protected,
          so anyone using the same device may be able to see them. Anonymous peer stories are
          the one exception: stories already submitted are stored online, and new submissions are temporarily paused.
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
            Try a guided exercise, browse the resource library, or read what other people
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
