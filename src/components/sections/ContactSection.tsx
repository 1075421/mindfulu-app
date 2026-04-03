import { useState } from "react";
import { motion } from "framer-motion";
import { Send, HelpCircle, MessageSquare, ShieldCheck, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { trackContactSubmission } from "@/hooks/use-analytics";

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

  const handlePromptClick = (prompt: string) => {
    setFormData((prev) => ({
      ...prev,
      message: prev.message ? `${prev.message}\n${prompt}` : prompt,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Message sent!",
      description: isAnonymous
        ? "Your anonymous message has been received. Thank you for reaching out."
        : "Thank you for reaching out. We'll get back to you soon.",
    });

    trackContactSubmission();
    setFormData({ name: "", email: "", message: "" });
    setIsAnonymous(false);
    setIsSubmitting(false);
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
              Share Your Story
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground">
              Have questions, feedback, or want to share your experience? We'd love to hear from you.
            </p>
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
            </motion.div>

            {/* Right Column - Form */}
            <motion.form
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              onSubmit={handleSubmit}
              className="space-y-5 sm:space-y-6"
            >
              {/* Anonymous Toggle */}
              <div className="flex items-center justify-between p-3 sm:p-4 rounded-lg bg-secondary/50 border border-border/50">
                <div className="flex items-center gap-3">
                  {isAnonymous ? (
                    <EyeOff className="w-5 h-5 text-sage-dark" />
                  ) : (
                    <ShieldCheck className="w-5 h-5 text-sage-dark" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {isAnonymous ? "Anonymous Mode" : "Share Your Identity"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {isAnonymous
                        ? "Your name and email won't be shared"
                        : "Toggle to send anonymously"}
                    </p>
                  </div>
                </div>
                <Switch
                  checked={isAnonymous}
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
                    {isAnonymous ? "Send Anonymously" : "Send Message"}
                  </>
                )}
              </Button>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
};
