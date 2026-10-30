import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

type Faq = { q: string; a: string };

const faqGroups: { title: string; items: Faq[] }[] = [
  {
    title: "About MindfulU",
    items: [
      {
        q: "What is MindfulU?",
        a: "MindfulU is a free educational wellbeing space for high school and college students. It brings together guided exercises, an on-device wellness dashboard, a resource library, and links to campus and independent crisis services. It is not medical care or a crisis-response service.",
      },
      {
        q: "Is MindfulU a replacement for therapy?",
        a: "No. MindfulU is for education, everyday coping skills and finding help — it is not treatment and it is not a substitute for a licensed professional. If you're struggling, your campus counseling center is the best first stop.",
      },
      {
        q: "Does it cost anything, or do I need an account?",
        a: "Everything on MindfulU is free, and you don't need an account to use the exercises, resources or support pages.",
      },
      {
        q: "Who is MindfulU for?",
        a: "High school and college students, including neurodivergent students and those supporting a friend. Younger students should seek support from a trusted adult or school counselor. There is no age verification or parent/guardian consent process currently implemented.",
      },
    ],
  },
  {
    title: "Privacy",
    items: [
      {
        q: "Where do my mood check-ins and journal entries go?",
        a: "They stay in this browser's local storage or installed app's storage and are not uploaded by MindfulU. Anyone using the same browser profile or device may be able to read them. MindfulU does not encrypt or password-protect this storage; owner sign-in does not lock wellness records. Protect access to your device and exported copies. Recommendations run locally without saving or sending your concern. Peer stories are stored online with your permission.",
      },
      {
        q: "Will my entries disappear?",
        a: "They can, if you clear your browser data, use private browsing, or switch to a different device or browser. If an entry matters to you, keep a copy somewhere else too.",
      },
      {
        q: "Do you track me?",
        a: "Wellness interaction counts stay on your device. The resource recommender matches your concern on this device without saving it or sending it online. Online stories and external videos/resources contact online services that may process technical request data. See Privacy for the feature-specific details.",
      },
    ],
  },
  {
    title: "Using the site",
    items: [
      {
        q: "Where do I start if I'm feeling overwhelmed right now?",
        a: "Start with the breathing or grounding exercise on the Wellness page — both take under five minutes. If it's urgent, call or text 988 (Suicide & Crisis Lifeline) or go to the Support page.",
      },
      {
        q: "How do I save a resource for later?",
        a: "Tap the bookmark icon on any resource card. Saved items collect on your Saved page, and they're stored on your device just like your journal.",
      },
      {
        q: "What's on the Resources page?",
        a: "Trusted organizations and hotlines plus real books, articles, podcasts and apps you can actually use, all filterable by topic like anxiety, sleep or focus.",
      },
      {
        q: "How are resource recommendations generated?",
        a: "The recommender matches words and topics in your description to our library on this device, without AI, an account or payment. Your concern is not saved, sent to a server or transmitted to an AI provider through this feature. Your journal and mood history are not used. Leaving or reloading the page clears the description. Suggestions are educational, not medical advice or a crisis assessment. Opening a suggested resource visits that provider's website without sending your concern.",
      },
      {
        q: "Can I make the text bigger or reduce animation?",
        a: "Yes. The accessibility controls on the Support page let you scale text, switch to a more readable font, and reduce motion. Your choices are remembered on your device.",
      },
    ],
  },
  {
    title: "Support & getting involved",
    items: [
      {
        q: "What should I do in a crisis?",
        a: "In the US, call or text 988 for the Suicide & Crisis Lifeline, any time, free and confidential. If someone is in immediate danger, call 911 or go to the nearest emergency room.",
      },
      {
        q: "How do I get help on my own campus?",
        a: "The Support page lists the kinds of services most campuses offer — counseling centers, dean of students, disability services and peer programs — along with how to approach each one.",
      },
      {
        q: "Can I contribute an article or share my story?",
        a: "The Support contact form prepares an email draft that you must send through your email service; it is not anonymous to that service or recipient. Public peer stories use the separate Peer Support form and require owner approval. Neither email nor stories are monitored for emergencies, and response times are not guaranteed.",
      },
    ],
  },
];

const FAQ = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqGroups.flatMap((g) =>
      g.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      }))
    ),
  };

  return (
    <PageLayout
      title="FAQ — Common Questions About MindfulU"
      description="Answers to common questions about MindfulU: what it is, how on-device wellness data is stored, where to find resources, and how to get support in a crisis."
      path="/faq"
      eyebrow="FAQ"
      heading="Questions, answered"
      intro="What MindfulU is, how your data is handled, and where to go when you need real support."
    >
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4 max-w-3xl space-y-10">
          {faqGroups.map((group) => (
            <div key={group.title}>
              <h2 className="text-xl sm:text-2xl font-serif font-semibold mb-3">{group.title}</h2>
              <Accordion type="single" collapsible className="card-elevated px-5">
                {group.items.map((item) => (
                  <AccordionItem key={item.q} value={item.q}>
                    <AccordionTrigger className="text-left">{item.q}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}

          <div className="p-6 rounded-xl bg-sage/10 border border-sage/20 text-center">
            <h2 className="text-lg font-serif font-semibold">Still have a question?</h2>
            <p className="mt-2 text-muted-foreground">
              The Support page has crisis lines, campus help and a contact form. The Resources page has
              books, podcasts, apps and trusted organizations.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <Button asChild>
                <Link to="/support">Go to Support</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/resources">Browse Resources</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default FAQ;
