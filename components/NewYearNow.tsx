import Link from "next/link";
import Icon from "./ui/Icon";
import { newYearStatus } from "@/lib/season";
import { JOHN_PLAN } from "@/lib/john-plan";

/**
 * The new-year twin of AdventNow: a countdown to January 1, then today's
 * chapter of the 21-day John plan. Server-rendered and revalidated hourly,
 * so nothing date-dependent runs on the client.
 */
export default function NewYearNow() {
  const s = newYearStatus();
  if (s.phase === "off") return null;

  let eyebrow: string, title: string, text: string, href: string, cta: string;
  if (s.phase === "before") {
    eyebrow = s.days === 1 ? "The new year starts tomorrow" : `${s.days} days to the new year`;
    title = "Start the year in the Gospel of John";
    text = "One chapter a day for 21 days, from January 1. A key verse and one question each day. Invite a friend to read it with you.";
    href = "/resources/gospel-of-john-reading-plan";
    cta = "Get the plan";
  } else if (s.phase === "john") {
    const d = JOHN_PLAN[s.day - 1];
    eyebrow = `21 days in John · day ${s.day} of 21`;
    title = `Today: John ${s.day}, ${d.title}`;
    text = `Key verse: ${d.key}. ${d.ask}`;
    href = "/resources/gospel-of-john-reading-plan";
    cta = "Open the plan";
  } else {
    eyebrow = "Finished John?";
    title = "Keep going: read Mark next";
    text = "The shortest, fastest-moving account of Jesus' life. Then Acts, to see what happened when the first Christians took the message to their cities.";
    href = "/blog/how-to-start-the-new-year-with-god";
    cta = "Your plan for the year";
  }

  return (
    <div className="ring-glow mb-5 flex flex-col gap-4 rounded-2xl border border-gold/25 bg-black/25 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <span className="twinkle" aria-hidden="true" />
      <span className="twinkle twinkle-b" aria-hidden="true" />
      <div>
        <p className="text-xs font-bold uppercase tracking-[.2em] text-gold-400">{eyebrow}</p>
        <p className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">{title}</p>
        <p className="mt-1.5 max-w-2xl leading-relaxed text-white/75">{text}</p>
      </div>
      <Link href={href} className="button-primary shrink-0">
        {cta} <Icon name="arrow" className="h-4 w-4" />
      </Link>
    </div>
  );
}
