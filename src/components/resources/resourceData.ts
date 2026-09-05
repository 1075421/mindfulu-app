import { Brain, MessageCircle, Sparkles, Bot, BookOpen, Newspaper, Headphones, Smartphone } from "lucide-react";

export type Resource = {
  name: string;
  description: string;
  url: string;
  tags?: string[];
  copyOnly?: boolean;
};

export type ResourceCategory = {
  title: string;
  icon: typeof Brain;
  resources: Resource[];
};

export const ALL_TAGS = [
  "Anxiety",
  "Stress",
  "Sleep",
  "Focus",
  "Depression",
  "Relationships",
  "Meditation",
  "AI Tools",
  "Books",
  "Articles",
  "Podcasts",
  "Apps",
] as const;


export const resourceCategories: ResourceCategory[] = [
  {
    title: "Mental Health",
    icon: Brain,
    resources: [
      {
        name: "National Institute of Mental Health",
        description: "Science-backed information on mental disorders, research, and treatment options.",
        url: "https://www.nimh.nih.gov/",
        tags: ["Anxiety", "Depression", "Stress"],
      },
      {
        name: "Mental Health America",
        description: "Resources for understanding mental health conditions and finding local support.",
        url: "https://www.mhanational.org/",
        tags: ["Anxiety", "Depression", "Stress"],
      },
      {
        name: "SAMHSA National Helpline",
        description: "24/7 free, confidential helpline for mental health and substance abuse.",
        url: "https://www.samhsa.gov/find-help/national-helpline",
        tags: ["Anxiety", "Depression", "Stress"],
      },
    ],
  },
  {
    title: "Communication",
    icon: MessageCircle,
    resources: [
      {
        name: "HelpGuide - Communication Skills",
        description: "Tips for improving communication in relationships and reducing conflict.",
        url: "https://www.helpguide.org/articles/relationships-communication/effective-communication.htm",
        tags: ["Relationships", "Stress"],
      },
      {
        name: "Verywell Mind",
        description: "Expert advice on improving mental wellness and interpersonal skills.",
        url: "https://www.verywellmind.com/",
        tags: ["Anxiety", "Relationships", "Depression"],
      },
      {
        name: "Psychology Today",
        description: "Articles on social skills, therapy resources, and finding mental health professionals.",
        url: "https://www.psychologytoday.com/",
        tags: ["Relationships", "Anxiety", "Depression"],
      },
    ],
  },
  {
    title: "Motivation",
    icon: Sparkles,
    resources: [
      {
        name: "Headspace",
        description: "Guided meditation and mindfulness exercises for focus and motivation.",
        url: "https://www.headspace.com/",
        tags: ["Meditation", "Focus", "Sleep", "Stress"],
      },
      {
        name: "TED Talks - Motivation",
        description: "Inspiring talks from experts on motivation, productivity, and personal growth.",
        url: "https://www.ted.com/topics/motivation",
        tags: ["Focus", "Stress"],
      },
      {
        name: "Mindful.org",
        description: "Practical guides for mindfulness, stress reduction, and staying motivated.",
        url: "https://www.mindful.org/",
        tags: ["Meditation", "Stress", "Sleep", "Focus"],
      },
    ],
  },
  {
    title: "AI Support",
    icon: Bot,
    resources: [
      {
        name: "Woebot",
        description: "AI-powered mental health companion using cognitive behavioral therapy techniques.",
        url: "https://woebothealth.com/",
        tags: ["AI Tools", "Anxiety", "Depression"],
      },
      {
        name: "Wysa",
        description: "Emotionally intelligent AI chatbot for anxiety, stress, and emotional support.",
        url: "https://www.wysa.io/",
        tags: ["AI Tools", "Anxiety", "Stress"],
      },
      {
        name: "ChatGPT",
        description: "General AI assistant that can help brainstorm solutions and provide information.",
        url: "https://chatgpt.com/",
        copyOnly: true,
        tags: ["AI Tools", "Focus"],
      },
    ],
  },
];
