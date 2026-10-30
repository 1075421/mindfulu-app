export type StoryAction = "approve" | "reject" | "unpublish" | "remove" | "delete";
export function parseStoryRequest(value: unknown): { action: string; id?: string; confirmDelete?: boolean } | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const body = value as Record<string, unknown>;
  if (Object.keys(body).some(key => !["action", "id", "confirmDelete"].includes(key))) return null;
  const action = body.action;
  if (typeof action !== "string") return null;
  if (["list", "list-approved", "list-rejected"].includes(action)) {
    return body.id === undefined && body.confirmDelete === undefined ? { action } : null;
  }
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