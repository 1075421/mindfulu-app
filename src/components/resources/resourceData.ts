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
  {
    title: "Books",
    icon: BookOpen,
    resources: [
      {
        name: "The Anxiety and Phobia Workbook — Edmund Bourne",
        description: "A practical, exercise-based workbook widely used for panic, worry and phobias.",
        url: "https://www.newharbinger.com/9781684034833/the-anxiety-and-phobia-workbook/",
        tags: ["Books", "Anxiety", "Stress"],
      },
      {
        name: "Feeling Good — David D. Burns",
        description: "The classic introduction to cognitive behavioral therapy for low mood and negative thinking.",
        url: "https://feelinggood.com/books/",
        tags: ["Books", "Depression"],
      },
      {
        name: "Why We Sleep — Matthew Walker",
        description: "What sleep actually does for memory, mood and learning — useful before your next all-nighter.",
        url: "https://www.simonandschuster.com/books/Why-We-Sleep/Matthew-Walker/9781501144325",
        tags: ["Books", "Sleep", "Focus"],
      },
      {
        name: "Atomic Habits — James Clear",
        description: "How small, repeatable routines build the study and self-care habits that stick.",
        url: "https://jamesclear.com/atomic-habits",
        tags: ["Books", "Focus"],
      },
      {
        name: "Unwinding Anxiety — Judson Brewer",
        description: "A mindfulness-based approach to breaking anxiety and worry loops, from a Brown University psychiatrist.",
        url: "https://drjud.com/book/",
        tags: ["Books", "Anxiety", "Meditation"],
      },
      {
        name: "Maybe You Should Talk to Someone — Lori Gottlieb",
        description: "A warm, funny memoir that demystifies what therapy is actually like.",
        url: "https://lorigottlieb.com/books/maybe-you-should-talk-to-someone/",
        tags: ["Books", "Relationships", "Depression"],
      },
      {
        name: "The Body Keeps the Score — Bessel van der Kolk",
        description: "The landmark book on how stress and trauma live in the body, and how people heal.",
        url: "https://www.penguinrandomhouse.com/books/313183/the-body-keeps-the-score-by-bessel-van-der-kolk-md/",
        tags: ["Books", "Stress", "Anxiety"],
      },
      {
        name: "Lost Connections — Johann Hari",
        description: "A journalist's investigation into the real causes of depression — and reconnection as treatment.",
        url: "https://thelostconnections.com/",
        tags: ["Books", "Depression", "Relationships"],
      },
      {
        name: "The Gifts of Imperfection — Brené Brown",
        description: "Short, gentle chapters on shame, self-worth and letting go of who you're supposed to be.",
        url: "https://brenebrown.com/book/the-gifts-of-imperfection/",
        tags: ["Books", "Relationships", "Depression"],
      },
      {
        name: "Deep Work — Cal Newport",
        description: "How to train sustained focus in a distracted world — written by a computer science professor.",
        url: "https://calnewport.com/writing/",
        tags: ["Books", "Focus"],
      },
    ],
  },
  {
    title: "Articles & Guides",
    icon: Newspaper,
    resources: [
      {
        name: "NIMH — Caring for Your Mental Health",
        description: "Government guide to everyday mental health care and knowing when to seek help.",
        url: "https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health",
        tags: ["Articles", "Stress", "Anxiety"],
      },
      {
        name: "JED Foundation — Mental Health Resource Center",
        description: "Student-focused articles on stress, transitions, relationships and helping a friend.",
        url: "https://jedfoundation.org/mental-health-resource-center/",
        tags: ["Articles", "Stress", "Relationships"],
      },
      {
        name: "Active Minds — Student Mental Health Resources",
        description: "Peer-led guidance for talking about mental health on campus.",
        url: "https://www.activeminds.org/about-mental-health/",
        tags: ["Articles", "Relationships"],
      },
      {
        name: "CDC — Tips for Better Sleep",
        description: "Short, evidence-based sleep hygiene checklist you can start tonight.",
        url: "https://www.cdc.gov/sleep/about/index.html",
        tags: ["Articles", "Sleep"],
      },
      {
        name: "Greater Good Magazine (UC Berkeley)",
        description: "Research-backed articles on gratitude, resilience, kindness and connection.",
        url: "https://greatergood.berkeley.edu/",
        tags: ["Articles", "Meditation", "Stress"],
      },
      {
        name: "NHS — Every Mind Matters",
        description: "Plain-language self-help guides for anxiety, low mood, sleep and stress.",
        url: "https://www.nhs.uk/every-mind-matters/",
        tags: ["Articles", "Anxiety", "Depression", "Sleep"],
      },
      {
        name: "Anxiety Canada — Anxiety 101",
        description: "Clear explanations of how anxiety works, plus step-by-step CBT tools you can try yourself.",
        url: "https://www.anxietycanada.com/learn-about-anxiety/anxiety-101/",
        tags: ["Articles", "Anxiety", "Stress"],
      },
      {
        name: "APA — Managing Your Stress in Tough Economic Times",
        description: "Practical guidance from the American Psychological Association on money stress and uncertainty.",
        url: "https://www.apa.org/topics/stress",
        tags: ["Articles", "Stress"],
      },
      {
        name: "NAMI — College Guide for Mental Health",
        description: "Starting college with a mental health condition: disclosure, accommodations and finding care on campus.",
        url: "https://www.nami.org/kids-teens-and-young-adults/young-adults/",
        tags: ["Articles", "Depression", "Anxiety", "Relationships"],
      },
      {
        name: "Sleep Foundation — Sleep Hygiene",
        description: "A detailed, research-based walkthrough of the habits that actually improve sleep.",
        url: "https://www.sleepfoundation.org/sleep-hygiene",
        tags: ["Articles", "Sleep"],
      },
    ],
  },
  {
    title: "Podcasts",
    icon: Headphones,
    resources: [
      {
        name: "The Happiness Lab — Dr. Laurie Santos",
        description: "Yale professor unpacks the science of what actually makes us feel better.",
        url: "https://www.pushkin.fm/podcasts/the-happiness-lab-with-dr-laurie-santos",
        tags: ["Podcasts", "Stress", "Focus"],
      },
      {
        name: "Ten Percent Happier",
        description: "Interviews and practical meditation advice for skeptics and beginners.",
        url: "https://www.tenpercent.com/podcast",
        tags: ["Podcasts", "Meditation", "Anxiety"],
      },
      {
        name: "The Anxiety Coaches Podcast",
        description: "Short episodes with concrete tools for panic, overthinking and body tension.",
        url: "https://www.theanxietycoachespodcast.com/",
        tags: ["Podcasts", "Anxiety"],
      },
      {
        name: "Therapy for Black Girls",
        description: "Dr. Joy Harden Bradford on mental wellness, identity and relationships.",
        url: "https://therapyforblackgirls.com/podcast/",
        tags: ["Podcasts", "Relationships", "Depression"],
      },
      {
        name: "Huberman Lab — Mental Health Episodes",
        description: "Stanford neuroscience on sleep, focus, stress and mood regulation.",
        url: "https://www.hubermanlab.com/",
        tags: ["Podcasts", "Sleep", "Focus"],
      },
      {
        name: "Sleepy — Bedtime Stories",
        description: "Calm readings of classic stories designed to help you fall asleep.",
        url: "https://sleepy.fm/",
        tags: ["Podcasts", "Sleep"],
      },
      {
        name: "The Hilarious World of Depression",
        description: "Comedians talk honestly about living with depression — proof you're not the only one.",
        url: "https://www.apmpodcasts.org/thwod/",
        tags: ["Podcasts", "Depression"],
      },
      {
        name: "Unlocking Us — Brené Brown",
        description: "Conversations on vulnerability, shame and courage with researchers and storytellers.",
        url: "https://brenebrown.com/podcast/unlocking-us/",
        tags: ["Podcasts", "Relationships", "Stress"],
      },
      {
        name: "Ologies — Anxiety & Psychology Episodes",
        description: "A comedy-science show interviewing real researchers; the psychology episodes are a great entry point.",
        url: "https://www.alieward.com/ologies",
        tags: ["Podcasts", "Anxiety", "Focus"],
      },
      {
        name: "Meditative Story",
        description: "First-person stories woven with original music and short mindfulness prompts.",
        url: "https://meditativestory.com/",
        tags: ["Podcasts", "Meditation", "Sleep"],
      },
    ],
  },
  {
    title: "Apps",
    icon: Smartphone,
    resources: [
      {
        name: "Insight Timer",
        description: "Huge free library of guided meditations, sleep tracks and breathing sessions.",
        url: "https://insighttimer.com/",
        tags: ["Apps", "Meditation", "Sleep"],
      },
      {
        name: "Calm",
        description: "Sleep stories, breathing programs and daily meditations; many campuses offer free access.",
        url: "https://www.calm.com/",
        tags: ["Apps", "Sleep", "Meditation"],
      },
      {
        name: "Finch — Self Care Pet",
        description: "Gentle daily self-care goals wrapped in a game — good if habit apps feel like a chore.",
        url: "https://finchcare.com/",
        tags: ["Apps", "Focus", "Depression"],
      },
      {
        name: "Daylio",
        description: "Fast, private mood and habit journal — tap to log, see patterns over time.",
        url: "https://daylio.net/",
        tags: ["Apps", "Depression", "Focus"],
      },
      {
        name: "MindShift CBT",
        description: "Free CBT-based app from Anxiety Canada for worry, panic and avoidance.",
        url: "https://www.anxietycanada.com/resources/mindshift-cbt/",
        tags: ["Apps", "Anxiety", "Stress"],
      },
      {
        name: "Forest",
        description: "Grow a virtual tree while you study — a simple way to stay off your phone.",
        url: "https://www.forestapp.cc/",
        tags: ["Apps", "Focus"],
      },
    ],
  },
];

