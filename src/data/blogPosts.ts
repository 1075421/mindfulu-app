export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  readingMinutes: number;
  tags: string[];
  /** Paragraphs and headings. Strings starting with "## " render as subheadings. */
  body: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "five-minute-reset-between-classes",
    title: "The 5-Minute Reset You Can Do Between Classes",
    excerpt:
      "You don't need an hour and a yoga mat. Here's a short reset that fits in the walk from one building to the next.",
    date: "2026-08-28",
    readingMinutes: 4,
    tags: ["Stress", "Mindfulness"],
    body: [
      "Most advice about calming down assumes you have time you don't have. Between a lecture that ran long and a lab across campus, five minutes is realistic. Five minutes is also enough to change how the rest of your afternoon feels.",
      "## Step 1: Slow the exhale",
      "Breathe in for four counts, out for six. A longer exhale nudges your nervous system out of alert mode. Do it six times — that's about a minute. If counting feels fussy, just make each out-breath longer than the in-breath.",
      "## Step 2: Name what's actually happening",
      "Say it plainly in your head: \"I'm behind on the reading and I'm worried about looking unprepared.\" Naming a feeling reduces its intensity. Vague dread is heavier than a specific problem.",
      "## Step 3: Pick the next single action",
      "Not the plan. The next action. \"Email the TA.\" \"Read two pages.\" Anxiety tends to expand to fill the size of the task you're imagining, so shrink the task.",
      "## Step 4: Move your body for sixty seconds",
      "Walk faster, roll your shoulders, stretch your hands. Stress lives in the body as much as the head, and physical change gives the mental change something to attach to.",
      "## Step 5: Do one kind thing for future-you",
      "Fill your water bottle. Put your charger in your bag. Small acts of self-maintenance are quietly convincing evidence that you're taking care of yourself.",
      "If five minutes isn't touching it — if the dread is there every day, or you're not sleeping, or nothing feels worth doing — that's not a willpower problem and a breathing exercise isn't the fix. Talk to someone at your counseling center, or start with the support page here.",
    ],
  },
  {
    slug: "how-to-ask-for-help-on-campus",
    title: "How to Actually Ask for Help on Campus",
    excerpt:
      "Counseling centers, deans, professors, friends — who to ask for what, and the exact words to use when you freeze.",
    date: "2026-08-12",
    readingMinutes: 6,
    tags: ["Support", "Campus"],
    body: [
      "The hardest part of getting help usually isn't the help. It's the fifteen seconds where you have to say out loud that you're struggling. Here's a map of who does what, and some sentences you can borrow.",
      "## Your counseling center",
      "Best for: ongoing anxiety, depression, grief, panic, anything that's lasted more than a couple of weeks. It's usually free or already covered by your student fees, and sessions are confidential.",
      "What to say when you call: \"Hi, I'd like to make a first appointment. I've been having a hard time with anxiety and I'm not sure where to start.\" That's it. You don't need a diagnosis or a tidy explanation.",
      "## A professor",
      "Best for: a specific deadline or exam you can't meet. You don't owe them your medical history.",
      "What to write: \"I'm dealing with a health issue that's affecting my work this week. Could I have a short extension on the assignment due Friday? I can have it to you by Monday.\" Ask for a specific new date — it makes yes easier.",
      "## Your dean of students or academic advisor",
      "Best for: when things have gone past one class — several missed weeks, a semester falling apart, needing a medical withdrawal or reduced load. They know options students don't know exist.",
      "## A friend",
      "Best for: not being alone with it. Be concrete about what you want, because people freeze when they don't know how to help.",
      "What to say: \"I'm having a rough stretch. I don't need advice, I just want company while I get through this week — can we study together Tuesday?\"",
      "## If it's urgent",
      "If you're thinking about hurting yourself, call or text 988 (Suicide & Crisis Lifeline) in the US. It's free, 24/7, and you don't have to be in immediate danger to use it.",
      "One last thing: asking early is easier than asking late, and nobody in these offices is surprised by what you're about to say. They do this every day.",
    ],
  },
  {
    slug: "sleep-is-a-study-strategy",
    title: "Sleep Is a Study Strategy, Not a Reward",
    excerpt:
      "Why the all-nighter costs more than it buys, and a realistic sleep plan for people with 9 a.m. classes and 1 a.m. brains.",
    date: "2026-07-30",
    readingMinutes: 5,
    tags: ["Sleep", "Focus"],
    body: [
      "Sleep gets treated like the thing you do after the work is done. Biologically it's the opposite: sleep is where the day's learning gets filed. Skip it and you're studying with a leaky notebook.",
      "## What one bad night actually does",
      "Attention, working memory and emotional regulation all take a hit. That last one matters most — after a short night, ordinary annoyances feel like emergencies, and it becomes much harder to tell a stressful week from a catastrophe.",
      "## A plan that survives contact with a real schedule",
      "Pick a wake time, not a bedtime. Consistency in when you get up steadies everything else, including when you naturally get sleepy.",
      "Get light in your eyes within an hour of waking — outside if you can, even on a cloudy day. It's the strongest signal your body clock has.",
      "Give yourself a wind-down that isn't your phone. Twenty minutes of reading, stretching, or a shower. The point is a boundary between the day and bed, not perfection.",
      "Keep caffeine before 2 p.m. It has a half-life of five to six hours, which means your 6 p.m. coffee is still half in your system at midnight.",
      "If you can't sleep after about twenty minutes, get up and do something dull in low light, then return. Lying awake trains your brain to associate bed with frustration.",
      "## About all-nighters",
      "If you must, protect the morning after: no big decisions, plan a real nap after the exam, and don't stack a second one. Two nights in a row is where mood and judgment fall off a cliff.",
      "If you're sleeping poorly for weeks despite doing all of this, it's worth talking to a doctor or your counseling center — persistent insomnia is treatable, and CBT-I works better than most people expect.",
    ],
  },
];

export const getPost = (slug?: string) => blogPosts.find((p) => p.slug === slug);

export const formatPostDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
