import { useState } from "react";
import { Copy, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";

export const AUTHOR_REMOVAL_NOTICE = "Save your private removal code. It is not saved in browser storage and cannot be recovered anonymously. Anyone with this code can request removal of your submission; it is not proof of your identity. Owners must review requests. Unpublishing retains the text privately; permanent deletion removes the active story and receipt records, not necessarily backups, provider logs or other people's copies.";
export function StoryReceipt({ code }: { code: string }) {
  const [message, setMessage] = useState("");
  return <div className="space-y-3 mt-4" data-ph-no-capture data-ph-sensitive>
    <h3 className="font-semibold">Your private removal code</h3><p className="text-sm text-muted-foreground">{AUTHOR_REMOVAL_NOTICE}</p>
    <Input aria-label="Your private removal code" readOnly value={code} className="font-mono" />
    <div className="flex gap-2"><Button variant="outline" onClick={async () => { try { await navigator.clipboard.writeText(code); setMessage("Code copied. Keep it somewhere safe."); } catch { setMessage("Copy failed. Select the code and copy it manually."); } }}><Copy className="w-4 h-4" />Copy code</Button>
    <Button variant="outline" onClick={() => { const url = URL.createObjectURL(new Blob([`MindfulU private story removal code\n${code}\nKeep this code private. Request removal at /peer-support.\n`], { type: "text/plain" })); const a = document.createElement("a"); a.href = url; a.download = "MindfulU-private-removal-code.txt"; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }}><Download className="w-4 h-4" />Download code</Button></div>
    {message && <p role="status" className="text-sm">{message}</p>}
  </div>;
}
export function StoryAuthorControls() {
  const [code, setCode] = useState(""); const [action, setAction] = useState("unpublish"); const [busy, setBusy] = useState(false); const [message, setMessage] = useState("");
  return <section aria-labelledby="author-removal-heading" data-ph-no-capture data-ph-sensitive>
    <h2 id="author-removal-heading" className="text-lg font-semibold mb-2">Request removal of your submission</h2><p className="text-sm text-muted-foreground mb-3">{AUTHOR_REMOVAL_NOTICE}</p>
    <form className="space-y-3" onSubmit={async e => { e.preventDefault(); if (!/^[a-f0-9]{64}$/.test(code.trim())) { setMessage("Enter your 64-character private removal code."); return; } setBusy(true); try { const { data, error } = await supabase.functions.invoke("request-story-removal", { body: { receipt: code.trim(), action } }); setMessage(error || data?.error ? "Request could not be processed. Please try again." : data.message); if (!error && !data?.error) setCode(""); } catch { setMessage("Request could not be processed. Please try again."); } finally { setBusy(false); } }}>
    <label htmlFor="removal-code" className="block text-sm">Private removal code</label><Input id="removal-code" autoComplete="off" maxLength={64} value={code} onChange={e => setCode(e.target.value)} />
    <label htmlFor="removal-action" className="block text-sm">Requested action</label><select id="removal-action" className="w-full rounded-md border border-input bg-background px-3 py-2" value={action} onChange={e => setAction(e.target.value)}><option value="unpublish">Unpublish (keep text privately)</option><option value="delete">Permanently delete active record</option></select>
    <Button type="submit" disabled={busy}>{busy ? "Sending…" : "Send removal request"}</Button>{message && <p role="status" className="text-sm">{message}</p>}</form>
    <p className="text-sm text-muted-foreground mt-3">Older submissions and lost codes need manual owner review: <a className="text-primary underline" href="mailto:ekakshyas@gmail.com?subject=MindfulU%20legacy%20story%20removal">contact the owner</a>. Do not email codes or sensitive health details. Matching story text alone does not prove authorship. Email reveals your address to the provider and recipient. No response time is guaranteed.</p>
  </section>;
}