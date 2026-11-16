import { Link } from "react-router-dom";

export const STUDENT_SAFETY_NOTICE = "MindfulU offers educational wellness support, not medical care or a crisis-response service. Journal entries, mood check-ins and peer stories are not monitored for emergencies. MindfulU cannot contact emergency services or intervene for you.";
export const AGE_ELIGIBILITY_NOTICE = "MindfulU is for high school students and older (ages 13+). If you are under 13, you are not permitted to use MindfulU. MindfulU does not verify ages, so we rely on you to follow this rule.";
export const YOUNGER_STUDENT_NOTICE = "If you are a teen, a trusted adult, school counselor or qualified professional can also help. If someone at home does not feel safe to talk to, choose another trusted adult. You do not have to wait for a reply or a keyword warning to seek help.";

export function StudentSafetyNotice() {
  return <aside aria-label="Safety and urgent support" className="mt-5 space-y-3 text-sm text-muted-foreground border-t border-border pt-4">
    <p>{STUDENT_SAFETY_NOTICE}</p>
    <p>{AGE_ELIGIBILITY_NOTICE}</p>
    <p>{YOUNGER_STUDENT_NOTICE}</p>
    <p>In the US: <a href="tel:988" className="text-primary underline">Call 988</a> or <a href="sms:988" className="text-primary underline">text 988</a> for the Suicide &amp; Crisis Lifeline (free, 24/7), or <a href="sms:741741?body=HOME" className="text-primary underline">text HOME to 741741</a> for Crisis Text Line (free, 24/7). If there is immediate danger, call your local emergency number (911 in the US). Outside the US, contact your local crisis service. <Link to="/support" className="text-primary underline">More support</Link>.</p>
  </aside>;
}