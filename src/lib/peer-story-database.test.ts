// @vitest-environment node
import { beforeAll, afterAll, expect, it } from "vitest";
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { parseStoryRequest } from "../../supabase/functions/moderate-stories/actions";
const db = new PGlite();
const digest = (s: string) => createHash("sha256").update(s).digest("hex");
beforeAll(async () => {
  await db.exec("CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role BYPASSRLS;");
  for (const name of ["0000_create_peer_stories.sql", "0001_peer_stories_least_privilege.sql", "0002_peer_story_private_receipts.sql", "0003_private_receipts_explicit_least_privilege.sql"]) await db.exec(readFileSync(`drizzle/migrations/${name}`, "utf8"));
}, 30000);
afterAll(async () => { await db.close(); });
it("atomically issues one pending story per receipt, permits retries and rejects conflicting reuse", async () => {
  const hash = digest("receipt-one");
  await db.query("SELECT submit_peer_story($1,'Stress',$2,true)", ["A fictional student is working through exam stress.", hash]);
  await db.query("SELECT submit_peer_story($1,'Stress',$2,true)", ["A fictional student is working through exam stress.", hash]);
  const { rows } = await db.query<{ status: string; reviewed_at: null; count: number }>("SELECT status,reviewed_at,count(*)::int AS count FROM peer_stories s JOIN peer_story_receipts r ON s.id=r.story_id WHERE receipt_hash=$1 GROUP BY status,reviewed_at", [hash]);
  expect(rows).toEqual([{ status: "pending", reviewed_at: null, count: 1 }]);
  await expect(db.query("SELECT submit_peer_story('A different fictional story for retry.','Stress',$1,true)", [hash])).rejects.toThrow("Conflicting retry");
});
it("verifies the receipt rather than another story's reference and keeps requests idempotent", async () => {
  const hash = digest("receipt-one");
  await db.query("SELECT request_peer_story_removal($1,'delete')", [digest("wrong")]);
  expect((await db.query("SELECT requested_action FROM peer_story_receipts WHERE receipt_hash=$1", [hash])).rows).toEqual([{ requested_action: null }]);
  await db.query("SELECT request_peer_story_removal($1,'delete')", [hash]);
  const before = (await db.query("SELECT requested_at FROM peer_story_receipts WHERE receipt_hash=$1", [hash])).rows;
  await db.query("SELECT request_peer_story_removal($1,'delete')", [hash]);
  expect((await db.query("SELECT requested_at FROM peer_story_receipts WHERE receipt_hash=$1", [hash])).rows).toEqual(before);
  expect((await db.query("SELECT status FROM peer_stories s JOIN peer_story_receipts r ON s.id=r.story_id WHERE receipt_hash=$1", [hash])).rows).toEqual([{ status: "pending" }]);
});
it.each(["short", "x".repeat(2001), "Contact student@example.com for help.", "Contact 212-555-0199 for more details."])("rejects invalid server-side text %s", async body => {
  await expect(db.query("SELECT submit_peer_story($1,'Stress',$2,true)", [body, digest(body)])).rejects.toThrow();
  expect((await db.query("SELECT count(*)::int AS n FROM peer_story_receipts WHERE receipt_hash=$1", [digest(body)])).rows).toEqual([{ n: 0 }]);
});
it("rejects invalid topics and missing acknowledgement", async () => {
  await expect(db.query("SELECT submit_peer_story('A fictional story about studying.','Invalid',$1,true)", [digest("topic")])).rejects.toThrow();
  await expect(db.query("SELECT submit_peer_story('A fictional story about studying.','Stress',$1,false)", [digest("consent")])).rejects.toThrow();
});
it("blocks public private-table reads, owner RPCs, approvals and modifications", async () => {
  await db.exec("SET ROLE anon");
  try {
    await expect(db.query("SELECT * FROM peer_story_receipts")).rejects.toThrow("permission denied");
    await expect(db.query("SELECT * FROM owner_story_page('pending')")).rejects.toThrow("permission denied");
    await expect(db.query("SELECT request_peer_story_removal($1,'delete')", [digest("receipt-one")])).rejects.toThrow("permission denied");
    await expect(db.query("INSERT INTO peer_stories(body,status) VALUES('A fictional direct API story.','approved')")).rejects.toThrow();
    await expect(db.query("UPDATE peer_stories SET status='approved'")).rejects.toThrow("permission denied");
    await expect(db.query("DELETE FROM peer_stories")).rejects.toThrow("permission denied");
  } finally { await db.exec("RESET ROLE"); }
});
it.each(["pending", "approved", "rejected"])("paginates all 125 %s fixtures including identical timestamps", async status => {
  await db.query("INSERT INTO peer_stories(body,status,created_at) SELECT 'A fictional pagination fixture for testing.',$1,'2020-01-01T00:00:00Z' FROM generate_series(1,125)", [status]);
  let cursor: { created_at: string; id: string } | undefined; const ids: string[] = [];
  for (let i = 0; i < 10; i++) {
    const { rows } = await db.query<{ id: string; created_at: string }>("SELECT * FROM owner_story_page($1,$2,$3)", [status, cursor?.created_at ?? null, cursor?.id ?? null]);
    const page = rows.slice(0, 50); ids.push(...page.map(s => s.id)); cursor = page.at(-1);
    if (rows.length <= 50) break;
  }
  const count = (await db.query<{ n: number }>("SELECT count(*)::int n FROM peer_stories WHERE status=$1", [status])).rows[0]?.n;
  expect(ids.length).toBe(count); expect(new Set(ids).size).toBe(count); expect(ids.length).toBeGreaterThan(100);
});
it("rejects malformed and injected cursors", () => {
  expect(parseStoryRequest({ action: "list", cursor: { time: "bad", id: "bad" } })).toBeNull();
  expect(parseStoryRequest({ action: "list", cursor: { time: "2026-10-30T00:00:00Z", id: "00000000-0000-0000-0000-000000000001", extra: "unsafe" } })).toBeNull();
});
it("another submission's receipt can request only its own removal", async () => {
  const hash = digest("receipt-two");
  await db.query("SELECT submit_peer_story('Another fictional student shares a sleep routine.','Sleep',$1,true)", [hash]);
  await db.query("SELECT request_peer_story_removal($1,'unpublish')", [hash]);
  expect((await db.query("SELECT requested_action FROM peer_story_receipts WHERE receipt_hash=$1", [digest("receipt-one")])).rows).toEqual([{ requested_action: "delete" }]);
  expect((await db.query("SELECT requested_action FROM peer_story_receipts WHERE receipt_hash=$1", [hash])).rows).toEqual([{ requested_action: "unpublish" }]);
});
it("paginates over 100 author requests across all story statuses", async () => {
  await db.exec("INSERT INTO peer_story_receipts(story_id,receipt_hash,requested_action,requested_at) SELECT id,replace(id::text,'-','') || replace(id::text,'-',''),'delete',now() FROM peer_stories WHERE created_at='2020-01-01T00:00:00Z' LIMIT 125");
  let cursor: { created_at: string; id: string } | undefined; const ids: string[] = [];
  for (let i = 0; i < 10; i++) {
    const { rows } = await db.query<{ id: string; created_at: string }>("SELECT * FROM owner_story_page('requests',$1,$2)", [cursor?.created_at ?? null, cursor?.id ?? null]);
    const page = rows.slice(0, 50); ids.push(...page.map(s => s.id)); cursor = page.at(-1); if (rows.length <= 50) break;
  }
  expect(ids.length).toBe(127); expect(new Set(ids).size).toBe(127);
});
it("deleting the active story cascades its receipt and request, and replay cannot restore it", async () => {
  const hash = digest("receipt-one");
  await db.query("DELETE FROM peer_stories WHERE id=(SELECT story_id FROM peer_story_receipts WHERE receipt_hash=$1)", [hash]);
  await db.query("SELECT request_peer_story_removal($1,'delete')", [hash]);
  expect((await db.query("SELECT count(*)::int AS n FROM peer_story_receipts WHERE receipt_hash=$1", [hash])).rows).toEqual([{ n: 0 }]);
});
it("staged release cutover denies direct inserts and ID reads but preserves approved public content", async () => {
  // Staged cutover SQL (previously docs/peer-story-release-cutover.sql, kept private outside the repo).
  const cutover = `REVOKE INSERT ON public.peer_stories FROM anon, authenticated;
REVOKE SELECT ON public.peer_stories FROM anon, authenticated;
GRANT SELECT (report_ref, body, topic, created_at, status) ON public.peer_stories TO anon, authenticated;`;
  await db.exec(cutover);
  await db.exec("SET ROLE anon");
  try {
    await expect(db.query("INSERT INTO peer_stories(body) VALUES('A fictional bypass attempt after cutover.')")).rejects.toThrow("permission denied");
    await expect(db.query("SELECT id FROM peer_stories")).rejects.toThrow("permission denied");
    const { rows } = await db.query<{ status: string }>("SELECT report_ref,body,status FROM peer_stories");
    expect(rows.length).toBe(125); expect(rows.every(r => r.status === "approved")).toBe(true);
  } finally { await db.exec("RESET ROLE"); }
});