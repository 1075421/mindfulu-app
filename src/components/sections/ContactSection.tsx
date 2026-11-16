import { useState } from "react";
import { motion } from "framer-motion";
import { Send, HelpCircle, MessageSquare, ShieldCheck, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { trackContactSubmission } from "@/hooks/use-analytics";
import { Link } from "react-router-dom";

const reasons = [
  {
    icon: HelpCircle,
    title: "Ask Questions",
    description: "Get guidance on mental health resources",
  },
  {
    icon: MessageSquare,
    title: "Share Feedback",
    description: "Help us improve this platform",
  },
];

const quickPrompts = [
  "I feel overwhelmed",
  "I need help finding resources",
  "I'm struggling with anxiety",
  "I want to talk to someone",
  "I need help with stress management",
  "I'm looking for campus support",
];

export const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pending, setPending] = useState<{
    mailto: string;
    gmail: string;
    plain: string;
  } | null>(null);

  const handlePromptClick = (prompt: string) => {
    setFormData((prev) => ({
      ...prev,
      message: prev.message ? `${prev.message}\n${prompt}` : prompt,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Deliver the message straight to the MindfulU inboxes via the visitor's
    // mail client — nothing is stored on a server, keeping stories private.
    const recipients = "ekakshyas@gmail.com,munnu1808@gmail.com";
    const subject = isAnonymous
      ? "MindfulU — Anonymous message"
      : `MindfulU — Message from ${formData.name || "a visitor"}`;
    const body = [
      isAnonymous ? "From: Anonymous" : `From: ${formData.name}`,
      isAnonymous ? "" : `Email: ${formData.email}`,
      "",
      formData.message,
      "",
      "— Sent from the MindfulU contact form",
    ].join("\n");

    const mailto = `mailto:${recipients}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      recipients,
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Use a real anchor click instead of window.location: embedded/preview
    // frames block top-level navigation to mailto: and silently do nothing.
    try {
      const a = document.createElement("a");
      a.href = mailto;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch {
      // ignored — the fallback panel below always gives the user a way through
    }

    setPending({ mailto, gmail, plain: `To: ${recipients}\nSubject: ${subject}\n\n${body}` });

    toast({
      title: "Your message is ready to send",
      description:
        "If your email app didn't open, use the Gmail button or copy the message below.",
    });

    trackContactSubmission();
    setIsSubmitting(false);
  };

  const handleCopy = async () => {
    if (!pending) return;
    try {
      await navigator.clipboard.writeText(pending.plain);
      toast({ title: "Copied", description: "Message copied to your clipboard." });
    } catch {
      toast({
        title: "Couldn't copy",
        description: "Please select the text manually and copy it.",
        variant: "destructive",
      });
    }
  };

  const handleStartOver = () => {
    setPending(null);
    setFormData({ name: "", email: "", message: "" });
    setIsAnonymous(false);
  };




  return (
    <section id="contact" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10 sm:mb-16"
          >
            <span className="section-badge">Connect</span>
            <h2 className="mt-6 text-2xl sm:text-3xl md:text-4xl font-serif font-semibold">
              Get in Touch
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground">
              Have questions, feedback, or want to tell us something? We'd love to hear from you.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">For ages 13+ only: if you are under 13, please do not send us personal information. This opens an email draft; it does not submit a public peer story. Messages are not monitored for emergencies and replies are not guaranteed. Public peer-story submissions are temporarily unavailable. For urgent help, use <Link to="/support" className="text-primary underline">crisis support</Link> rather than waiting for email.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3 className="text-lg sm:text-xl font-serif font-semibold mb-4 sm:mb-6">Why Reach Out?</h3>
              <div className="space-y-3 sm:space-y-4">
                {reasons.map((reason) => (
                  <div
                    key={reason.title}
                    className="flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg bg-secondary/50"
                  >
                    <div className="w-10 h-10 rounded-lg bg-sage/15 flex items-center justify-center flex-shrink-0">
                      <reason.icon className="w-5 h-5 text-sage-dark" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm sm:text-base">{reason.title}</h4>
                      <p className="text-xs sm:text-sm text-muted-foreground">{reason.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Prompts */}
              <div className="mt-6 sm:mt-8">
                <h4 className="text-sm font-medium text-foreground mb-3">
                  Not sure what to say? Try one of these:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => handlePromptClick(prompt)}
                      className="px-3 py-1.5 text-xs sm:text-sm rounded-full border border-sage/30 bg-sage/5 text-foreground hover:bg-sage/15 hover:border-sage/50 transition-all"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 sm:mt-8 p-3 sm:p-4 bg-muted/50 rounded-lg border border-border">
                <p className="text-xs sm:text-sm text-muted-foreground">
                  <strong>Note:</strong> This form is for general inquiries. For urgent mental health support, please contact the{" "}
                  <a href="tel:988" className="text-sage-dark hover:underline font-medium">
                    988 Lifeline
                  </a>
                  .
                </p>
              </div>

              {/* Direct Email */}
              <div className="mt-6 sm:mt-8 p-3 sm:p-4 bg-secondary/50 rounded-lg border border-border/50">
                <p className="text-sm font-medium text-foreground mb-2">
                  Prefer email? Reach out directly:
                </p>
                <a
                  href="mailto:ekakshyas@gmail.com"
                  className="inline-flex items-center gap-2 text-sm text-foreground hover:text-sage-dark transition-colors group"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 shrink-0"
                    aria-hidden="true"
                  >
                    <path
                      fill="#EA4335"
                      d="M5.5 3.5h13A3.5 3.5 0 0 1 22 7v10a3.5 3.5 0 0 1-3.5 3.5h-13A3.5 3.5 0 0 1 2 17V7a3.5 3.5 0 0 1 3.5-3.5z"
                    />
                    <path
                      fill="#4285F4"
                      d="M22 7v10c0 .34-.05.67-.14.98L12 12.5 2.14 17.98A3.5 3.5 0 0 1 2 17V7l10 5.5L22 7z"
                    />
                    <path
                      fill="#34A853"
                      d="M2.14 17.98 12 12.5l9.86 5.48A3.5 3.5 0 0 1 18.5 20.5h-13a3.5 3.5 0 0 1-3.36-2.52z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M22 7l-10 5.5L2 7a3.5 3.5 0 0 1 3.5-3.5h13A3.5 3.5 0 0 1 22 7z"
                    />
                  </svg>
                  <span className="underline-offset-2 group-hover:underline">
                    ekakshyas@gmail.com
                  </span>
                </a>
              </div>
            </motion.div>

            {/* Right Column - Form */}
            <motion.form
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              onSubmit={handleSubmit}
              className="space-y-5 sm:space-y-6 min-w-0"
            >
              {/* Anonymous Toggle */}
              <div className="flex items-center justify-between gap-3 p-3 sm:p-4 rounded-lg bg-secondary/50 border border-border/50">
                <div className="flex items-center gap-3 min-w-0">
                  {isAnonymous ? (
                    <EyeOff className="w-5 h-5 shrink-0 text-sage-dark" />
                  ) : (
                    <ShieldCheck className="w-5 h-5 shrink-0 text-sage-dark" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {isAnonymous ? "Omit identity fields" : "Include identity fields"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {isAnonymous
                        ? "Name/email fields are omitted; your email account may still identify you"
                        : "Toggle to omit the name and email fields from the draft"}
                    </p>
                  </div>
                </div>
                <Switch
                  checked={isAnonymous}
                  aria-label="Omit identity fields from email draft"
                  onCheckedChange={setIsAnonymous}
                />
              </div>

              {!isAnonymous && (
                <>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      Your Name
                    </label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required={!isAnonymous}
                      className="bg-card"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email Address
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required={!isAnonymous}
                      className="bg-card"
                    />
                  </div>
                </>
              )}

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Your Message or Story
                </label>
                <Textarea
                  id="message"
                  placeholder="Share your thoughts, questions, or experience..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  maxLength={1000}
                  className="bg-card resize-none"
                />
                <p className="mt-1 text-xs text-muted-foreground text-right">
                  {formData.message.length}/1000
                </p>
              </div>

              <Button
                type="submit"
                variant="hero"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Prepare email draft
                  </>
                )}
              </Button>

              {pending && (
                <div className="p-4 rounded-lg bg-secondary/60 border border-border space-y-3">
                  <p className="text-sm font-medium text-foreground">
                    Didn't your email app open?
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Some browsers block email apps from opening automatically. Use one of
                    these instead — your message is already written out for you.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button type="button" variant="outline" size="sm" asChild>
                      <a href={pending.gmail} target="_blank" rel="noopener noreferrer">
                        Open in Gmail
                      </a>
                    </Button>
                    <Button type="button" variant="outline" size="sm" asChild>
                      <a href={pending.mailto}>Open email app</a>
                    </Button>
                    <Button type="button" variant="outline" size="sm" onClick={handleCopy}>
                      Copy message
                    </Button>
                    <Button type="button" variant="ghost" size="sm" onClick={handleStartOver}>
                      Start over
                    </Button>
                  </div>
                  <pre className="text-xs text-muted-foreground whitespace-pre-wrap break-words max-h-40 overflow-auto bg-card p-3 rounded border border-border/50">
                    {pending.plain}
                  </pre>
                </div>
              )}
            </motion.form>

          </div>
        </div>
      </div>
    </section>
  );
};
