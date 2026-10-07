export const STORY_TOPICS = [
  "General",
  "Anxiety",
  "Stress",
  "Loneliness",
  "Depression",
  "Neurodiversity",
  "Academics",
  "Relationships",
  "Sleep",
] as const;

export const STORY_MIN = 20;
export const STORY_MAX = 2000;

const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const PHONE = /(\+?\d[\d\s().-]{8,}\d)/;

/** Returns an error message, or null if the story can be submitted. */
export function validateStory(text: string): string | null {
  const t = text.trim();
  if (t.length < STORY_MIN) return `Please write at least ${STORY_MIN} characters.`;
  if (t.length > STORY_MAX) return `Please keep it under ${STORY_MAX} characters.`;
  if (EMAIL.test(t) || PHONE.test(t)) return "To stay anonymous, please remove emails or phone numbers.";
  return null;
}
