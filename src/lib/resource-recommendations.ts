import { resourceCategories, type Resource } from "@/components/resources/resourceData";

const TYPES: Record<string, string> = { Books: "Book", "Articles & Guides": "Article", Podcasts: "Podcast" };
export const recommendationCatalog = resourceCategories.flatMap(category => {
  const type = TYPES[category.title];
  return type ? category.resources.map(resource => ({ ...resource, type })) : [];
});

const topicWords: Record<string, string[]> = {
  Anxiety: ["anxiety", "anxious", "worry", "worried", "worrying", "panic", "overthinking", "racing", "nervous", "scared"],
  Stress: ["stress", "stressed", "stressful", "overwhelmed", "overwhelming", "exams", "exam", "test", "midterms", "burnout", "pressure", "money", "budget"],
  Sleep: ["sleep", "sleeping", "insomnia", "tired", "bedtime", "night", "nightmares", "awake", "exhausted"],
  Focus: ["focus", "focusing", "concentrate", "concentration", "distracted", "distraction", "study", "studying", "homework", "procrastination", "procrastinating", "adhd", "motivation"],
  Depression: ["depression", "depressed", "sad", "sadness", "hopeless", "empty", "numb", "low mood", "worthless"],
  Relationships: ["relationships", "relationship", "friends", "friend", "friendship", "lonely", "loneliness", "alone", "homesick", "homesickness", "family", "breakup", "roommate", "belong", "bullying"],
  Meditation: ["meditation", "meditate", "mindfulness", "mindful", "grounding", "breathing", "relax", "relaxation"],
};

const normalize = (text: string) => text.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const contains = (text: string, phrase: string) => (` ${text} `).includes(` ${phrase} `);
export const canRecommend = (concern: string) => concern.trim().length >= 3 && concern.trim().length <= 1000;
export type Recommendation = { resource: Resource & { type: string }; reason: string };

// Conservative support prompt, not a risk assessment; it cannot detect every crisis.
export const needsCrisisSupport = (concern: string) => {
  const text = normalize(concern);
  return ["suicide", "suicidal", "kill myself", "end my life", "hurt myself", "harm myself", "self harm", "dont want to live", "do not want to live", "want to die", "kill someone", "hurt someone", "hurt others"].some(phrase => contains(text, phrase));
};

export function recommendResources(concern: string) {
  if (!canRecommend(concern)) return { crisis: false, matched: false, picks: [] as Recommendation[] };
  const text = normalize(concern);
  const topics = Object.entries(topicWords).filter(([, words]) => words.some(word => contains(text, word))).map(([topic]) => topic);
  const words = [...new Set(text.split(" ").filter(word => word.length > 3 && !["with", "have", "this", "that", "what", "about", "been", "feel", "feeling", "really", "just", "dealing"].includes(word)))];
  const ranked = recommendationCatalog.map((resource, index) => {
    const matches = topics.filter(topic => resource.tags?.includes(topic));
    const content = normalize(`${resource.name} ${resource.description}`);
    const score = matches.length * 10 + words.filter(word => contains(content, word)).length;
    return { resource, index, matches, score };
  }).filter(item => item.score > 0).sort((a, b) => b.score - a.score || a.index - b.index);
  const matched = ranked.length > 0;
  const candidates = matched ? ranked : recommendationCatalog.filter(resource => ["NIMH — Caring for Your Mental Health", "The Happiness Lab — Dr. Laurie Santos", "The Gifts of Imperfection — Brené Brown"].includes(resource.name)).map((resource, index) => ({ resource, index, matches: [] as string[], score: 0 }));
  // Include each available format, then fill with the strongest remaining matches.
  const selected: typeof candidates = [];
  for (const type of ["Article", "Book", "Podcast"]) {
    const item = candidates.find(candidate => candidate.resource.type === type);
    if (item) selected.push(item);
  }
  for (const item of candidates) {
    if (selected.length >= 6) break;
    if (!selected.includes(item)) selected.push(item);
  }
  return {
    crisis: needsCrisisSupport(concern), matched,
    picks: selected.map(({ resource, matches }) => ({ resource, reason: matches.length ? `From our ${matches.join(" and ").toLowerCase()} collection. ${resource.description}` : resource.description })),
  };
}