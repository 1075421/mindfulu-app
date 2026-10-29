import { Capacitor } from "@capacitor/core";

export const isNative = () => Capacitor.isNativePlatform();

export function publicResourceUrl(raw: string): string | null {
  try {
    const url = new URL(raw);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch { return null; }
}

export async function openPublicResource(url: string) {
  const safe = publicResourceUrl(url);
  if (!safe) throw new Error("This resource link isn't valid.");
  if (isNative()) {
    const { Browser } = await import("@capacitor/browser");
    await Browser.open({ url: safe });
  } else window.open(safe, "_blank", "noopener,noreferrer");
}

export async function sharePublicResource(title: string, raw: string) {
  const url = publicResourceUrl(raw);
  if (!url) throw new Error("This resource link isn't valid.");
  if (isNative()) {
    const { Share } = await import("@capacitor/share");
    await Share.share({ title, url, dialogTitle: "Share resource" });
  } else if (navigator.share) await navigator.share({ title, url });
  else { await navigator.clipboard.writeText(url); return "copied"; }
  return "shared";
}

export const REMINDER_ID = 731;
export async function setLocalReminder(time: string | null) {
  if (!isNative()) throw new Error("Reminders are available in the installed phone app.");
  const { LocalNotifications } = await import("@capacitor/local-notifications");
  if (!time) { await LocalNotifications.cancel({ notifications: [{ id: REMINDER_ID }] }); return; }
  const [hour, minute] = time.split(":").map(Number);
  if (!Number.isInteger(hour) || hour < 0 || hour > 23 || !Number.isInteger(minute) || minute < 0 || minute > 59) throw new Error("Choose a valid time.");
  const permission = await LocalNotifications.requestPermissions();
  if (permission.display !== "granted") throw new Error("Notifications aren't allowed. You can change this in your phone settings.");
  await LocalNotifications.cancel({ notifications: [{ id: REMINDER_ID }] });
  await LocalNotifications.schedule({ notifications: [{ id: REMINDER_ID, title: "MindfulU", body: "A moment for yourself.", schedule: { on: { hour, minute }, repeats: true } }] });
}