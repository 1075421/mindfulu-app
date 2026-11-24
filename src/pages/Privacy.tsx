import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { WELLNESS_CLEAR_SCOPE, WELLNESS_CLEAR_EXCLUSIONS, WELLNESS_CLEAR_LIMITATIONS } from "@/lib/wellness-privacy";
import { STUDENT_SAFETY_NOTICE, YOUNGER_STUDENT_NOTICE, AGE_ELIGIBILITY_NOTICE } from "@/components/StudentSafetyNotice";

const PRIMARY_EMAIL = "ekakshyas@gmail.com";
const SECOND_EMAIL = "munnu1808@gmail.com";
const Mail = ({ to }: { to: string }) => <a href={`mailto:${to}`} className="text-primary underline break-all">{to}</a>;

const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 space-y-3">
    <h2 id={`${id}-title`} className="text-xl font-semibold">{title}</h2>
    {children}
  </section>
);
const Sub = ({ children }: { children: ReactNode }) => <h3 className="font-semibold pt-1">{children}</h3>;

const GLANCE: { title: string; text: ReactNode }[] = [
  { title: "Stays on your device", text: "Journal entries, mood check-ins, reminder settings, saved resources and display settings stay in this browser or app. They are not sent to MindfulU, are not encrypted, and anyone using the same device may see them." },
  { title: "You can clear it", text: <>Export or clear your journal, moods and saved items from <Link to="/dashboard" className="text-primary underline">Dashboard</Link>. Turn reminders off in settings. Clear this site's data in your browser for the rest.</> },
  { title: "Contact form", text: "MindfulU does not save what you type. The form opens your own email app or a Gmail draft, and the message is sent like any normal email." },
  { title: "Peer stories", text: "New stories are paused. Stories already shared are stored online with Lovable Cloud, and only approved ones are public. MindfulU's authorized owners can review, approve, reject, unpublish or permanently delete them. Copies in backups or logs may remain for a time." },
  { title: "Services we use", text: "Lovable hosts the site and counts visits (no cookies, no identifying you). YouTube loads when you play a video. Google Search Console shows owners summary search data. Outside links follow their own policies." },
  { title: "Not fully known", text: "How long some providers keep server logs and backups, and how long Google and email providers keep their own data." },
  { title: "Ages 13+ only", text: "Users under 13 are not permitted to use MindfulU. Ages are not checked." },
];

const TOC = [
  ["collect", "What MindfulU collects"], ["local", "Your wellness records (on your device)"], ["contact", "Contact form and email"],
  ["stories", "Anonymous peer stories"], ["owners", "Who can moderate"], ["analytics", "Visitor statistics"],
  ["cookies", "Cookies and browser storage"], ["services", "Other services and outside content"], ["recommender", "On-device resource recommendations"],
  ["phone", "Phone permissions"], ["delete", "What you can clear or delete"], ["unknown", "What is still unknown"],
  ["age", "Age and safety"], ["questions", "Questions and requests"],
] as const;

const Privacy = () => <PageLayout title="Privacy — MindfulU" description="Plain-language summary and full policy: what MindfulU keeps on your device, what is stored online, and which services are used." path="/privacy" heading="Your privacy matters" intro="Different parts of MindfulU handle information differently. Start with the summary, then read the details.">
  <div className="container mx-auto max-w-3xl px-4 py-10 space-y-10 text-foreground">
    <p className="text-sm text-muted-foreground">Updated November 24, 2026</p>

    <section aria-labelledby="glance-title" className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-sm">
      <h2 id="glance-title" className="text-2xl font-semibold mb-1">Privacy at a glance</h2>
      <p className="text-muted-foreground mb-4">MindfulU does collect some information, and nothing online is completely private. Here is the short version.</p>
      <ul className="space-y-3">
        {GLANCE.map(item => <li key={item.title} className="leading-relaxed"><span className="font-semibold">{item.title}: </span>{item.text}</li>)}
      </ul>
    </section>

    <nav aria-label="Privacy policy sections" className="rounded-xl bg-muted/50 p-4">
      <h2 className="font-semibold mb-2">Full privacy policy</h2>
      <ol className="grid gap-1 sm:grid-cols-2 list-decimal list-inside text-sm">
        {TOC.map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-primary underline">{label}</a></li>)}
      </ol>
    </nav>

    <Section id="collect" title="1. What MindfulU collects">
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>On your device only:</strong> wellness records and preferences you create (see section 2). MindfulU does not receive them.</li>
        <li><strong>Online, with Lovable Cloud:</strong> peer stories already submitted, private removal-code records, and sign-in details for MindfulU's authorized owners.</li>
        <li><strong>Visitor statistics from Lovable:</strong> pages visited, where visitors came from, country, browser, operating system, device type, time on page, page speed and errors (see section 6).</li>
        <li><strong>By other services:</strong> YouTube, Unsplash, OpenStreetMap, email providers and outside websites receive what you send them when you use them.</li>
      </ul>
      <p>Visitors do not create accounts. MindfulU does not ask for your name to use the site.</p>
    </Section>

    <Section id="local" title="2. Your wellness records (on your device)">
      <p>Journal entries, mood check-ins, saved resources, reminder settings, accessibility and theme settings, and local interaction counts are kept in this browser's local storage or in the installed app's storage. MindfulU does not send these records to its online service, and <strong>MindfulU's owners cannot see them</strong>.</p>
      <p>This storage is not encrypted or password-protected. Anyone using the same browser profile or device may be able to see it, including through Dashboard. Owner sign-in does not lock it. Scripts running on this site can also read browser storage. Browser and app records are separate and are not backed up across devices.</p>
      <p>Avoid saving sensitive details on a shared device. Exported files contain unencrypted personal information, so keep them safe.</p>
    </Section>

    <Section id="contact" title="3. Contact form and email">
      <p>The Support contact form does not store submissions on MindfulU's servers. When you send it, it builds a message to MindfulU's team (<Mail to={PRIMARY_EMAIL} /> and <Mail to={SECOND_EMAIL} />) and opens your own email app, or a Gmail draft if you choose that option. Nothing is sent until you send it from your email.</p>
      <p>Email is not anonymous. Your email provider and the recipients see your address and message, and keep them under their own policies. Gmail draft links include the recipients, subject and message. Please don't email crisis information or sensitive health details.</p>
    </Section>

    <Section id="stories" title="4. Anonymous peer stories">
      <p>New peer-story submissions are paused. Stories already submitted stay stored as described here.</p>
      <Sub>What is stored</Sub>
      <p>For each story: its text, topic, submission time and review status, stored online in Lovable Cloud. No name or account was required, but your words can still identify you.</p>
      <Sub>What is shown</Sub>
      <p>Only approved stories are public. Pending and rejected stories are not shown publicly. Hiding a story on your device only hides it for you.</p>
      <Sub>How long it is kept</Sub>
      <p>There is no automatic expiry. Stories stay stored until an authorized owner permanently deletes them. Unpublishing removes a story from public view but keeps its text in a private list. Permanent deletion removes the story, its removal-code record and any request from the active database.</p>
      <p>Permanent deletion does not guarantee immediate removal from database backups, provider logs, email reports or copies other people made. How long these are kept has not been fully verified. Restoring an older backup could bring back deleted records, and the owners would need to delete them again.</p>
      <Sub>Removal codes</Sub>
      <p>Newer submissions received a private removal code. MindfulU keeps only a scrambled (hashed) version of it, plus when it was stored and when any removal was requested or carried out. The code is not saved in your browser and cannot be recovered. Anyone who has the code can use the <Link to="/peer-support" className="text-primary underline">author removal form</Link> to ask for unpublishing or deletion. A request goes to the owners for review and does not change the story automatically. The reply does not confirm whether a code matched.</p>
      <p>For older stories or lost codes, email <Mail to={PRIMARY_EMAIL} /> for manual review. Don't email your code or health details. Matching story text alone does not prove you wrote it, so removal can't be guaranteed. There is no guaranteed response time, and reports are not emergency support.</p>
    </Section>

    <Section id="owners" title="5. Who can moderate">
      <p>Only MindfulU's authorized owners can sign in to moderate. They can review, approve, reject, unpublish and permanently delete peer stories, and view removal requests. Visitor sign-up is not available. The online service checks each owner action.</p>
      <p>Owners cannot see the journal entries, mood check-ins or other records stored on your device.</p>
    </Section>

    <Section id="analytics" title="6. Visitor statistics">
      <p>Lovable, which hosts MindfulU, adds a small script to the published site to count visits. It records the pages visited, where visitors came from, their country, browser, operating system and device type (desktop, mobile or tablet), how long they stay, how fast pages load, and errors. Click tracking is turned off.</p>
      <p>Lovable's visitor statistics use no cookies, store nothing on your device, don't keep IP addresses and don't identify visitors. Each visit is counted separately. Detailed data is kept for 90 days and daily summaries for a year. This is recorded for every visitor; there is no in-app opt-out. Lovable collects this data for us. <a href="https://lovable.dev/privacy" className="text-primary underline" target="_blank" rel="noopener noreferrer">Lovable's privacy policy</a> explains how it handles it.</p>
      <p>Like any website, your browser's requests reveal your IP address to the hosting and network providers that deliver the site. We have not verified how long those server logs are kept.</p>
      <Sub>Google Search Console</Sub>
      <p>MindfulU's owners use Google Search Console to see summary search information, such as which Google searches showed MindfulU, how many clicks and impressions it got, and which pages appeared. This comes from Google, not from MindfulU. Google's own privacy and retention policies apply.</p>
    </Section>

    <Section id="cookies" title="7. Cookies and browser storage">
      <p>MindfulU does not use advertising or tracking cookies, and Lovable's visitor statistics use none. A review on October 30, 2026 observed two hosting cookies: Cloudflare's <code>__cf_bm</code> (bot protection, about 30 minutes) and <code>__dpl</code> (about seven days, purpose not yet confirmed by the provider). Hosting settings may change.</p>
      <p>Owner sign-in keeps a session in browser storage. Wellness records and preferences are stored separately in local storage until cleared. The site asks browsers not to send a Referer header on its own requests, but this doesn't hide your IP address or the addresses you visit.</p>
    </Section>

    <Section id="services" title="8. Other services and outside content">
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Lovable:</strong> hosts the website and provides the backend (Lovable Cloud) that stores peer stories and owner sign-ins, plus visitor statistics.</li>
        <li><strong>YouTube:</strong> video thumbnails load from Google/YouTube. The privacy-enhanced player loads only when you choose a video. This doesn't guarantee cookie-free or tracking-free playback.</li>
        <li><strong>Unsplash:</strong> campus photos load from Unsplash.</li>
        <li><strong>OpenStreetMap:</strong> if you choose location lookup, your browser asks permission and your coordinates are sent to OpenStreetMap's Nominatim service to find your state. Manual search sends no coordinates.</li>
        <li><strong>Google Search Console:</strong> used by owners only (see section 6).</li>
        <li><strong>Outside resources and email:</strong> opening articles, apps, podcasts or email uses those providers' services and policies.</li>
      </ul>
      <p>These services receive your network requests and may use their own cookies. Fonts and core exercises are bundled with the app. We have not verified these services' retention periods.</p>
    </Section>

    <Section id="recommender" title="9. On-device resource recommendations">
      <p>The recommender matches words in your description to resources on this device. Your description is not saved or sent online, no AI service is used, and your journal and moods are not used. It disappears when you leave or reload the page.</p>
      <p>Matching can miss context and is not a crisis assessment. Suggestions are educational, not medical advice, diagnosis or treatment.</p>
    </Section>

    <Section id="phone" title="10. Phone permissions">
      <p>In the installed app, reminders are optional notifications scheduled on your phone. Permission is asked only when you turn them on, and you can turn them off. The share button shares only a resource link you choose, never journal or mood data. Location access is optional.</p>
    </Section>

    <Section id="delete" title="11. What you can clear or delete">
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Dashboard:</strong> export or clear your local wellness records. {WELLNESS_CLEAR_SCOPE}</li>
        <li><strong>Not cleared by Dashboard:</strong> {WELLNESS_CLEAR_EXCLUSIONS}</li>
        <li><strong>Reminders:</strong> turn them off in settings.</li>
        <li><strong>Browser:</strong> clear this site's cookies and site data in browser settings, and clear history separately. This may reset preferences.</li>
        <li><strong>Peer stories:</strong> use your removal code, or email the owners (section 4). You cannot delete a story yourself.</li>
        <li><strong>Emails:</strong> delete sent emails from your own email account. Copies the recipients received stay with them.</li>
      </ul>
      <p>{WELLNESS_CLEAR_LIMITATIONS}</p>
      <p>You cannot delete Lovable's visitor statistics, Google's data, provider logs or backups from within MindfulU.</p>
    </Section>

    <Section id="unknown" title="12. What is still unknown">
      <ul className="list-disc pl-5 space-y-2">
        <li>How long hosting and backend server logs are kept, and whether they include IP addresses.</li>
        <li>Exactly when deleted stories leave database backups.</li>
        <li>The purpose of the <code>__dpl</code> hosting cookie.</li>
        <li>How long Google, YouTube, Unsplash, OpenStreetMap and email providers keep their own data.</li>
        <li>Final legal and App Store privacy requirements, which still need review. No legal compliance is claimed.</li>
      </ul>
    </Section>

    <Section id="age" title="13. Age and safety">
      <p className="font-medium">{AGE_ELIGIBILITY_NOTICE}</p>
      <p>{STUDENT_SAFETY_NOTICE}</p>
      <p>{YOUNGER_STUDENT_NOTICE}</p>
      <p>MindfulU is intended for high school students and older (ages 13+): in high school, college, university, graduate or trade school, online or homeschooled, or not in school. Users under 13 are not permitted to use MindfulU, including the journal, mood check-ins and peer stories. Some users aged 13–17 are minors. MindfulU does not verify ages: there is no age check or parent/guardian consent process, so this rule depends on users following it. If we learn a peer story came from someone under 13, we will unpublish it and delete it from the active database. Backups and logs may keep copies for a time.</p>
      <p>The recommender's phrase list is not a crisis assessment and can miss things. No warning does not mean someone is safe. In the US, call or text 988, or text HOME to 741741. If there is immediate danger, call your local emergency number (911 in the US). Elsewhere, contact your local crisis service.</p>
    </Section>

    <Section id="questions" title="14. Questions and requests">
      <p>For privacy questions, story concerns or owner account deletion, email <Mail to={PRIMARY_EMAIL} /> or <Mail to={SECOND_EMAIL} />. Do not email urgent crisis information. Account deletion for owners is handled by request, not automatically.</p>
    </Section>
  </div>
</PageLayout>;
export default Privacy;
