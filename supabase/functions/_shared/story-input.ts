import { z } from "npm:zod@3.25.76";

export const submissionSchema = z.object({
  body: z.string().trim().min(20).max(2000).refine(v => !/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(v) && !/(\+?\d[\d\s().-]{8,}\d)/.test(v)),
  topic: z.enum(["General", "Anxiety", "Stress", "Loneliness", "Depression", "Neurodiversity", "Academics", "Relationships", "Sleep"]),
  consent: z.literal(true),
  receipt: z.string().regex(/^[a-f0-9]{64}$/),
}).strict();
export const removalSchema = z.object({ receipt: z.string().regex(/^[a-f0-9]{64}$/), action: z.enum(["unpublish", "delete"]) }).strict();
export async function hashReceipt(receipt: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(receipt));
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
}