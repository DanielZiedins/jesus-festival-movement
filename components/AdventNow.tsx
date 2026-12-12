import Link from "next/link";
import Icon from "./ui/Icon";
import { adventStatus } from "@/lib/season";
import { CHRISTMAS_PLAN } from "@/lib/christmas-plan";

const FOCUS: Record<string, string> = {
  Hope: "Pray for people who are lonely, grieving or without enough this Christmas, and write down three names to invite.",
  Peace: "Pray for families under strain and for churches across your city to work together, then reach out to someone you've drifted from.",
  Joy: "Pray for everyone who will hear the Christmas story this month, and hand out your invitations.",
  Love: "Pray for those who will be alone on Christmas Day, and make room at your table.",
};

/**
 * "Where are we in Advent?": a server component, so the date is decided on
 * the server and the page revalidates hourly; nothing date-dependent is
 * rendered on the client, so hydration can't mismatch.
 */
export default function AdventNow() {
  const s = adventStatus();
  if (s.phase === "off") return null;

  let eyebrow: string, title: string, text: string, href: string, cta: string;
  // The 12-day Christmas story plan runs Dec 13 (day 1) to Dec 24 (day 12).
  let reading: { label: string; text: string } | null = null;
  if (s.phase === "week") {
    const day = 13 - s.daysToChristmas;
    const d = CHRISTMAS_PLAN.find((x) => x.day === day);
    if (d) reading = { label: `Today's Christmas reading · day ${d.day} of 12`, text: `${d.ref}: ${d.title}` };
    else if (s.daysToChristmas <= 17)
      reading = { label: "Starts December 13", text: "The Christmas story in 12 days, finishing on Christmas Eve" };
  }
  if (s.phase === "before") {
    eyebrow = s.days === 1 ? "Advent begins tomorrow" : `Advent begins in ${s.days} days`;
    title = "Get ready to pray for your city";
    text = "Four weeks of Hope, Peace, Joy and Love, leading to Christmas Day. Print the guide and choose who you'll pray for.";
    href = "/resources/advent-prayer-guide";
    cta = "Get the Advent guide";
  } else if (s.phase === "christmas") {
    eyebrow = "Merry Christmas";
    title = "The Word became flesh";
    text = "Jesus came near. Thank Him today, and if you're exploring faith, the best gift there is can be received now.";
    href = "/know-jesus";
    cta = "Know Jesus";
  } else {
    eyebrow = `Advent · week ${s.week} · ${s.daysToChristmas} ${s.daysToChristmas === 1 ? "day" : "days"} to Christmas`;
    title = `This week: ${s.theme}`;
    text = FOCUS[s.theme];
    href = `/resources/advent-prayer-guide#week-${s.week}`;
    cta = `Pray week ${s.week}`;
  }

  return (
    <div className="ring-glow mb-5 flex flex-col gap-4 rounded-2xl border border-gold/25 bg-black/25 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <span className="twinkle" aria-hidden="true" />
      <span className="twinkle twinkle-b" aria-hidden="true" />
      <div>
        <p className="text-xs font-bold uppercase tracking-[.2em] text-gold-400">{eyebrow}</p>
        <p className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">{title}</p>
        <p className="mt-1.5 max-w-2xl leading-relaxed text-white/75">{text}</p>
        {reading && (
          <Link
            href="/resources/christmas-story-reading-plan"
            className="group mt-3 inline-flex flex-wrap items-baseline gap-x-2 rounded-xl border border-white/10 bg-white/[.04] px-3.5 py-2 text-sm transition hover:border-gold/40"
          >
            <span className="font-bold uppercase tracking-[.14em] text-gold-400 text-[.7rem]">{reading.label}</span>
            <span className="font-semibold text-white">{reading.text}</span>
            <Icon name="arrow" className="h-3.5 w-3.5 self-center text-gold transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
      <Link href={href} className="button-primary shrink-0">
        {cta} <Icon name="arrow" className="h-4 w-4" />
      </Link>
    </div>
  );
}
