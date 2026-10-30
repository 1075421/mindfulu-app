export function storyReportUrl(reference: string): string {
  return `mailto:ekakshyas@gmail.com?subject=${encodeURIComponent(`MindfulU story report: ${reference}`)}&body=${encodeURIComponent(`Public reporting reference: ${reference}\nReason for reporting:\n\nPlease do not include private health details. This is not a crisis service.`)}`;
}
export function approvedStoryAction(action: string): "approved" | "rejected" | null {
  if (action === "approve") return "approved";
  if (action === "reject" || action === "remove" || action === "unpublish") return "rejected";
  return null;
}