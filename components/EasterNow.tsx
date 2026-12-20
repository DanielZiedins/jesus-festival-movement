import Link from "next/link";
import Icon from "./ui/Icon";
import { easterStatus } from "@/lib/season";
import { HOLY_WEEK_PLAN } from "@/lib/holy-week-plan";

/**
 * The Lent/Easter twin of AdventNow: Lent week by week, then each day of
 * Holy Week with its reading, then Easter morning. Server-rendered and
 * revalidated hourly, so the date is never decided on the client.
 */
export default function EasterNow() {
  const s = easterStatus();
  if (s.phase === "off") return null;

  let eyebrow: string, title: string, text: string, href: string, cta: string;
  if (s.phase === "before") {
    eyebrow = s.days === 1 ? "Lent begins tomorrow" : `Lent begins in ${s.days} days`;
    title = "Forty days to prepare for Easter";
    text = "A season to slow down, pray and turn back to God. Choose a simple practice, and start praying for the people you'll invite at Easter.";
    href = "/blog/what-is-lent";
    cta = "What is Lent?";
  } else if (s.phase === "lent") {
    eyebrow = `Lent · week ${s.week} · ${s.daysToEaster} days to Easter`;
    title = s.daysToEaster > 21 ? "Pray for three people by name" : "Invite them to Easter";
    text =
      s.daysToEaster > 21
        ? "Write down three people who don't yet know Jesus and pray for them every day of Lent."
        : "Easter is close. Invite the people you've been praying for to a service, a meal or a walk through Holy Week together.";
    href = s.daysToEaster > 21 ? "/blog/how-to-pray-for-your-city" : "/blog/easter-outreach-ideas-for-churches";
    cta = s.daysToEaster > 21 ? "How to pray" : "Easter ideas";
  } else if (s.phase === "holyweek") {
    const d = HOLY_WEEK_PLAN[s.day - 1];
    eyebrow = `Holy Week · ${s.name}`;
    title = `Today: ${d.ref}`;
    text = `${d.title}. ${d.ask}`;
    href = "/resources/holy-week-reading-plan";
    cta = "Read today";
  } else if (s.phase === "easter") {
    eyebrow = "Easter Sunday";
    title = "He is risen!";
    text = "The tomb is empty. Jesus is alive, and anyone who trusts Him can be forgiven and know God. Celebrate today, and tell someone.";
    href = "/know-jesus";
    cta = "Know Jesus";
  } else {
    eyebrow = "The week after Easter";
    title = "Follow up while it's fresh";
    text = "Thank everyone who came, invite guests to one easy next step, and keep praying for every name.";
    href = "/blog/how-to-follow-up-with-christmas-visitors";
    cta = "Follow-up plan";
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
