import { useEffect, useState } from "react";
import { Download, Trash2, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog";
import { clearWellnessData, wellnessExport, STORAGE_ERROR } from "@/lib/wellness-storage";
import { isNative, setLocalReminder } from "@/lib/native";
import { safeGet } from "@/lib/safe-storage";
import { toast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";
import { WELLNESS_CLEAR_SCOPE, WELLNESS_CLEAR_EXCLUSIONS, WELLNESS_CLEAR_LIMITATIONS } from "@/lib/wellness-privacy";

export function WellnessDataControls() {
  const [time, setTime] = useState("18:00");
  const [enabled, setEnabled] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!isNative()) return;
    void import("@capacitor/local-notifications").then(async ({ LocalNotifications }) => {
      const pending = await LocalNotifications.getPending();
      setEnabled(pending.notifications.some((n) => n.id === 731));
      setTime(safeGet("mindfulu-reminder-time") ?? "18:00");
    }).catch(() => toast({ title: "Couldn't check reminders", variant: "destructive" }));
  }, []);
  const download = () => {
    try {
      const url = URL.createObjectURL(new Blob([wellnessExport()], { type: "application/json" }));
      const a = document.createElement("a"); a.href = url; a.download = "mindfulu-private-backup.json"; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch { toast({ title: "Couldn't export", description: "Please try again in your browser.", variant: "destructive" }); }
  };
  const reminder = async (enable: boolean) => {
    setBusy(true);
    try {
      await setLocalReminder(enable ? time : null);
      setEnabled(enable);
      try { localStorage.setItem("mindfulu-reminder-time", time); } catch { /* schedule is authoritative */ }
      toast({ title: enable ? "Reminder scheduled" : "Reminder turned off" });
    } catch (e) { toast({ title: "Reminder not changed", description: e instanceof Error ? e.message : "Please try again.", variant: "destructive" }); }
    finally { setBusy(false); }
  };
  return <section aria-labelledby="private-data-title" className="border-t border-border mt-10 py-8">
    <h2 id="private-data-title" className="text-xl font-serif font-semibold">Your data on this device</h2>
    <p className="text-sm text-muted-foreground mt-2 mb-4">Journal entries, check-ins, bookmarks and activity records stay in this browser profile or installed app. Anyone using the same browser profile or device may be able to access them. MindfulU does not encrypt or password-protect this storage. Exported files contain unencrypted personal information; protect them separately.</p>
    <div className="text-sm text-muted-foreground space-y-3 mb-4"><p>{WELLNESS_CLEAR_SCOPE}</p><p>{WELLNESS_CLEAR_EXCLUSIONS}</p><p>{WELLNESS_CLEAR_LIMITATIONS}</p><p>For a broader cleanup, use your browser's settings to clear this site's cookies and site data, and clear browsing history separately. This can sign you out and reset preferences; it still does not delete downloads or online records.</p></div>
    <div className="flex flex-wrap gap-3">
      <Button variant="outline" onClick={download}><Download /> Export wellness data</Button>
      <AlertDialog><AlertDialogTrigger asChild><Button variant="outline"><Trash2 /> Clear wellness data</Button></AlertDialogTrigger>
        <AlertDialogContent className="max-h-[85dvh] overflow-y-auto"><AlertDialogHeader><AlertDialogTitle>Clear wellness data on this device?</AlertDialogTitle><AlertDialogDescription asChild><div className="space-y-3"><p>{WELLNESS_CLEAR_SCOPE}</p><p>{WELLNESS_CLEAR_EXCLUSIONS}</p><p>{WELLNESS_CLEAR_LIMITATIONS}</p><p>Export a copy first if you need one; exported files are not encrypted by MindfulU.</p></div></AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => {
            if (clearWellnessData()) { toast({ title: "Wellness data cleared" }); window.location.reload(); }
            else toast({ title: "Couldn't clear all data", description: "Some records may remain. Allow site storage and try again, or use your browser's site-data settings. Reload open MindfulU pages before checking what remains.", variant: "destructive" });
          }}>Clear this device</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>
      <Button variant="link" asChild><Link to="/privacy">Privacy</Link></Button>
    </div>
    {isNative() && <div className="mt-8 border-t border-border pt-6">
      <h3 className="font-semibold flex items-center gap-2"><Bell className="h-4 w-4" /> Daily reminder</h3>
      <div className="flex flex-wrap items-center gap-3 mt-3"><label htmlFor="reminder-time">Time</label><input id="reminder-time" type="time" className="rounded-md border border-input bg-background p-2" value={time} onChange={(e) => setTime(e.target.value)} />
        <Button disabled={busy} onClick={() => reminder(true)}>{enabled ? "Update reminder" : "Enable reminder"}</Button>
        {enabled && <Button variant="outline" disabled={busy} onClick={() => reminder(false)}>Turn off</Button>}
      </div>
    </div>}
  </section>;
}