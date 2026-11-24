export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  readingMinutes: number;
  tags: string[];
  /** Paragraphs and headings. Strings starting with "## " render as subheadings. */
  body: string[];
  /** General background reading from established organizations. */
  sources?: { label: string; url: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "five-minute-reset-between-classes",
    sources: [{ label: "American Psychological Association: Stress", url: "https://www.apa.org/topics/stress" }, { label: "NIMH: Caring for Your Mental Health", url: "https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health" }],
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
    sources: [{ label: "NIMH: Caring for Your Mental Health", url: "https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health" }],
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
    sources: [{ label: "CDC: About Sleep", url: "https://www.cdc.gov/sleep/about/index.html" }, { label: "Sleep Foundation: Sleep Hygiene", url: "https://www.sleepfoundation.org/sleep-hygiene" }],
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
      "If you're sleeping poorly for weeks despite doing all of this, it's worth talking to a doctor or your counseling center — persistent sleep problems are worth getting checked, and a doctor can explain options such as CBT-I (cognitive behavioral therapy for insomnia).",
    ],
  },
  {
    slug: "test-anxiety-before-the-exam",
    sources: [{ label: "Anxiety & Depression Association of America", url: "https://adaa.org/" }, { label: "American Psychological Association: Stress", url: "https://www.apa.org/topics/stress" }],
    title: "What to Do About Test Anxiety Before the Exam",
    excerpt:
      "Blanking on material you know is a body response, not a knowledge problem. Here's how to work with it in the week before and the hour before.",
    date: "2026-09-01",
    readingMinutes: 5,
    tags: ["Anxiety", "Stress", "Focus"],
    body: [
      "Test anxiety is frustrating precisely because it's unfair: you can know the material and still freeze. That's because the problem isn't in your notes — it's in your nervous system treating the exam room like a threat. The fix is to calm the body, not cram more.",
      "## The week before: rehearse, don't just review",
      "Anxiety feeds on uncertainty. Take at least one practice test under real conditions — timed, no phone, sitting at a desk. Each rehearsal teaches your brain that the situation is survivable, which lowers the alarm on the actual day.",
      "Study in short, spaced sessions instead of one long cram. Spaced practice builds stronger recall, and finishing each session with a small win gives your brain evidence that you're prepared — which is what anxious thoughts keep demanding.",
      "## The night before",
      "Stop studying by early evening. The last-hour cram mostly raises anxiety without adding much retention. Lay out what you need for the morning, eat something real, and protect your sleep — a rested brain retrieves information far better than a red-eyed one.",
      "## The hour before",
      "Arrive early enough that you're not rushing, but not so early you marinate in other people's panic. Skip the hallway group review — comparing what others memorized at the door only creates doubt.",
      "Do a slow breathing cycle: in for four, out for six, six times. If your hands are shaky or your heart is pounding, remind yourself that adrenaline and excitement feel identical in the body — you can read this energy as readiness.",
      "## During the exam",
      "If you blank on a question, skip it and keep moving. Answers often surface once the pressure is off that specific item. If a wave of panic hits, put the pen down, press your feet into the floor, name five things you can see, and take two slow breaths — thirty seconds is enough to come back.",
      "## When it's bigger than test day",
      "If anxiety is severe, long-standing, or showing up in more than exams, your counseling center can help — and many campuses offer exam accommodations for documented anxiety. That's a normal, widely used support, not an exception.",
    ],
  },
  {
    slug: "feeling-lonely-in-a-crowded-dorm",
    sources: [{ label: "NIMH: Caring for Your Mental Health", url: "https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health" }],
    title: "Feeling Lonely in a Crowded Dorm",
    excerpt:
      "Being surrounded by people and still feeling alone is one of the most common — and least talked about — parts of college. It's also fixable.",
    date: "2026-08-20",
    readingMinutes: 5,
    tags: ["Relationships", "Depression"],
    body: [
      "Loneliness in college has a specific sting: everyone looks busy and connected, so eating alone feels like evidence that something's wrong with you. It isn't. Surveys of students consistently find that a majority feel lonely at some point in the year — the dining hall is full of people performing the same confidence you think you're missing.",
      "## Why proximity isn't connection",
      "A dorm gives you nearness, not friendship. Real connection needs repetition plus a little vulnerability — seeing the same people regularly, and gradually sharing something true. Small talk with fifty strangers is more draining than one honest conversation.",
      "## Start embarrassingly small",
      "Connection grows from low-stakes repetition, not grand gestures. Sit in the same spot in the library. Say one thing to the person next to you in class — a comment about the homework counts. Join one recurring thing: a club, an intramural team, a study group. Recurring matters more than interesting, because familiarity does the heavy lifting.",
      "## Borrow structure",
      "If initiating feels impossible, let an event do it for you. Club meetings, volunteer shifts and campus jobs all hand you a role and a reason to talk, which removes the hardest part. Nobody has ever been judged for showing up to something they signed up for.",
      "## Use the phone differently",
      "Scrolling other people's social lives when you're lonely reliably makes it worse. Use the same device to message one actual person — an old friend, a cousin, someone from home — with something specific: \"thinking of you, how's your week?\" Reaching out first feels risky; almost everyone is glad to receive it.",
      "## When loneliness won't lift",
      "If it's been weeks, you're withdrawing from things you used to enjoy, or the loneliness comes with heavy hopelessness, that's worth more than tips — your counseling center sees this every single day, and it's something counseling centers often help with.",
    ],
  },
  {
    slug: "focus-when-your-brain-wont-cooperate",
    sources: [{ label: "NIMH: ADHD", url: "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd" }, { label: "CDC: About Sleep", url: "https://www.cdc.gov/sleep/about/index.html" }],
    title: "How to Focus When Your Brain Won't Cooperate",
    excerpt:
      "You sit down to study and twenty minutes vanish. Focus is a setup problem more than a willpower problem — here's how to set it up.",
    date: "2026-08-05",
    readingMinutes: 6,
    tags: ["Focus", "Stress", "Sleep"],
    body: [
      "Most focus advice amounts to \"try harder,\" which is like telling someone with a headache to have less head. Concentration is heavily downstream of your environment and your body's state. Change those first.",
      "## Fix the inputs before blaming yourself",
      "Sleep, food, and movement set the ceiling on attention. A brain on five hours of sleep cannot be disciplined into focus. If you're consistently foggy, the highest-leverage fix is boring: a regular wake time and a real breakfast.",
      "## Design out the distraction",
      "Willpower loses to a visible phone every time — some research suggests even a face-down, silent phone on the desk can pull at your attention. Put it in another room or a bag. Not silenced: gone. If you need it for two-factor logins, log in first, then exile it.",
      "## Work in sprints with a real finish line",
      "Pick one specific task — \"outline the introduction,\" not \"work on the paper\" — and set a timer for 25 minutes. When it rings, stop and take five minutes away from the screen. The timer works because starting is the hard part, and starting is easier when there's a guaranteed end.",
      "## Capture, don't chase",
      "Random thoughts — text someone, check the grade, did I pay that bill — will ambush you mid-sprint. Keep a scrap of paper next to you and write them down instead of acting on them. Writing it down tells your brain it's handled, and most of them look silly by the break anyway.",
      "## Match the task to the hour",
      "Most people have one or two genuinely sharp windows a day — find yours and defend it for hard thinking. Save email, laundry and easy reading for the slump hours. Rearranging when you work often beats trying to change how you work.",
      "## When it's more than distraction",
      "If focus has always been a struggle everywhere — not just studying — and comes with losing things, restlessness or unfinished everything, it's worth asking your campus health or counseling service about an ADHD evaluation. And if the fog arrived alongside low mood or anxiety, getting support for that may also help concentration.",
    ],
  },
  {
    slug: "managing-homesickness-first-semester",
    sources: [{ label: "NIMH: Caring for Your Mental Health", url: "https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health" }, { label: "American Psychological Association: Stress", url: "https://www.apa.org/topics/stress" }],
    title: "Managing Homesickness in Your First Semester",
    excerpt:
      "Missing home doesn't mean college was the wrong choice. It means you're attached to people and places — and that's something you can work with.",
    date: "2026-10-13",
    readingMinutes: 5,
    tags: ["Relationships", "Campus"],
    body: [
      "Homesickness tends to arrive just when you expected to be settled in: a few weeks into the semester, after the novelty fades and before new routines feel like your own. It's one of the most common experiences of first-year students, and it says nothing bad about you or your choice of school. It's a sign that you're attached to people and places, which is a good thing to be.",
      "## Why it hits now",
      "At home, a lot of comfort ran in the background: familiar food, people who already knew you, routines you never had to think about. In college, all of that has to be rebuilt at once. Homesickness is partly grief for the old version and partly the tiredness of building a new one.",
      "## Keep contact, but give it a shape",
      "Calling home helps. Calling home constantly can keep one foot out the door. Try a regular, predictable check-in, like a Sunday call, instead of reaching for your phone every time you feel low. Having something to look forward to makes the in-between days easier.",
      "## Make your space feel like yours",
      "Bring or buy a few things that feel like home: a blanket, photos, a favourite mug, the snack you always ate. Small sensory comforts work faster than you'd think.",
      "## Build one local routine",
      "Familiarity is the antidote. Pick one thing you repeat on campus every week, like the same café on Tuesdays, a weekly club meeting or a regular gym time. Repetition turns a strange place into your place.",
      "## Say it out loud",
      "Tell someone on your floor or in a class that you miss home. Almost everyone around you is feeling some version of it, and saying it first often opens the door to a real friendship.",
      "## When it's more than missing home",
      "If homesickness comes with constant crying, not eating or sleeping, skipping classes, or thoughts of leaving that won't go away, talk to your counseling center. They see this every fall and can help. If you ever feel unsafe, call or text 988.",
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

/** A post is visible only once its date has arrived — schedule ahead by future-dating posts. */
export const isPostPublished = (post: BlogPost) =>
  new Date(post.date + "T00:00:00") <= new Date();

export const publishedPosts = blogPosts
  .filter(isPostPublished)
  .sort((a, b) => b.date.localeCompare(a.date));

/** How often new articles go live. */
export const publishingCadence = "New articles every other Tuesday";

/** Planned upcoming articles — shown on the blog so readers know what's next. */
export type ScheduledTopic = {
  title: string;
  date: string; // ISO publish date
  tags: string[];
};

export const scheduledTopics: ScheduledTopic[] = [
  {
    title: "Burnout vs. Being Tired: How to Tell the Difference",
    date: "2026-10-27",
    tags: ["Stress", "Focus"],
  },
  {
    title: "Building a Support System When You're Shy",
    date: "2026-11-10",
    tags: ["Relationships", "Anxiety"],
  },
  {
    title: "Money Stress and Mental Health on a Student Budget",
    date: "2026-11-24",
    tags: ["Stress", "Campus"],
  },
];
