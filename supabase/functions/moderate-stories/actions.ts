export type StoryAction = "approve" | "reject" | "unpublish" | "remove" | "delete";
export function parseStoryRequest(value: unknown): { action: string; id?: string; confirmDelete?: boolean; cursor?: { time: string; id: string } } | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const body = value as Record<string, unknown>;
  if (Object.keys(body).some(key => !["action", "id", "confirmDelete", "cursor"].includes(key))) return null;
  const action = body.action;
  if (typeof action !== "string") return null;
  if (["list", "list-approved", "list-rejected", "list-requests"].includes(action)) {
    if (body.id !== undefined || body.confirmDelete !== undefined) return null;
    if (body.cursor === undefined) return { action };
    const c = body.cursor as Record<string, unknown>;
    if (!c || typeof c !== "object" || Array.isArray(c) || Object.keys(c).some(k => !["time", "id"].includes(k)) || typeof c.time !== "string" || !/^\d{4}-\d{2}-\d{2}T[\d:.]+(?:Z|[+-]\d{2}:\d{2})$/.test(c.time) || !Number.isFinite(Date.parse(c.time)) || typeof c.id !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(c.id)) return null;
    return { action, cursor: { time: c.time, id: c.id } };
  }
  if (body.cursor !== undefined) return null;
  if (!["approve", "reject", "unpublish", "remove", "delete"].includes(action) || typeof body.id !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(body.id)) return null;
  if (action === "delete" && body.confirmDelete !== true) return null;
  if (action !== "delete" && body.confirmDelete !== undefined) return null;
  return { action, id: body.id, confirmDelete: body.confirmDelete === true };
}
export function storyStatusForAction(action: string): "approved" | "rejected" | null {
  if (action === "approve") return "approved";
  if (["reject", "unpublish", "remove"].includes(action)) return "rejected";
  return null;
}