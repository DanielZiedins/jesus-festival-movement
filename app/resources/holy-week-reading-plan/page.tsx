import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/JsonLd";
import PrintButton from "@/components/PrintButton";
import ReadingPlan from "@/components/ReadingPlan";
import { SITE } from "@/lib/content";
import { HOLY_WEEK_PLAN } from "@/lib/holy-week-plan";

const PATH = "/resources/holy-week-reading-plan";
const URL = `${SITE.url}${PATH}`;

const HOW = [
  ["Start on Palm Sunday", "One reading for each day of Holy Week, following what happened that day, finishing on Easter morning."],
  ["Ask the question", "Each day has one question. Write a sentence in reply, or talk it over with someone."],
  ["Pray what you read", "Turn it into a short prayer: thank God, ask Him, or tell Him honestly where you are."],
  ["Read it together", "Most readings take five to ten minutes. Read aloud as a family, a small group or with a friend who's exploring faith."],
] as const;

export const metadata: Metadata = {
  title: "Holy Week Reading Plan: Palm Sunday to Easter in 8 Days (Free)",
  description:
    "A free Holy Week reading plan: follow the last week of Jesus' life day by day in Mark's Gospel, from Palm Sunday to Good Friday and Easter morning. A reading, key verse and one question each day. Tick it off or print it.",
  keywords: [
    "holy week reading plan",
    "easter bible reading plan",
    "holy week bible readings",
    "lent reading plan",
    "printable easter reading plan",
    "what happened during holy week",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: URL,
    title: "Holy Week in 8 Days | Jesus Festival Movement",
    description: "Follow the last week of Jesus' life day by day in Mark, from Palm Sunday to Easter morning.",
  },
};

const ld = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HowTo",
      "@id": `${URL}#plan`,
      name: "Read Holy Week in 8 days",
      description: "Eight readings from the Gospel of Mark, one for each day from Palm Sunday to Easter Sunday, with a key verse and a reflection question.",
      totalTime: "P8D",
      step: HOLY_WEEK_PLAN.map((d) => ({
        "@type": "HowToStep",
        position: d.day,
        name: `Day ${d.day}: ${d.ref}: ${d.title}`,
        text: `Read ${d.ref}. Key verse: ${d.key}. ${d.ask}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE.name, item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Resources", item: `${SITE.url}/resources` },
        { "@type": "ListItem", position: 3, name: "Holy Week Reading Plan", item: URL },
      ],
    },
  ],
};

export default function HolyWeekPlanPage() {
  return (
    <>
      <JsonLd data={ld} />
      <Nav />
      <main id="main" className="print-compact bg-[#050812]">
        <section className="relative isolate overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_76%_18%,rgba(244,196,92,.18),transparent_28%),radial-gradient(circle_at_10%_45%,rgba(233,95,50,.12),transparent_26%),#050812] pb-14 pt-36 sm:pb-16 sm:pt-44 print:pb-2 print:pt-0">
          <div className="star-field absolute inset-0" aria-hidden="true" />
          <div className="grain" />
          <div className="container-x relative z-10">
            <div className="mx-auto max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-[.3em] text-gold">A free Easter reading plan</p>
              <h1 className="mt-5 font-display text-[clamp(2.8rem,7.5vw,6rem)] font-bold uppercase leading-[.88] tracking-[-.05em] text-white">
                Holy Week{" "}
                <span className="block text-gradient-gold">in 8 days.</span>
              </h1>
              <p className="mt-7 max-w-3xl text-xl leading-relaxed text-white/75">
                Walk through the last week of Jesus&apos; life as it happened,
                from Palm Sunday to the cross and the empty tomb. &ldquo;He has
                risen! He is not here&rdquo; (Mark 16:6).
              </p>
              <div className="no-print mt-8 flex flex-col gap-3 sm:flex-row">
                <PrintButton label="Print the plan" />
                <Link href="/blog/what-is-easter-really-about" className="button-secondary">
                  What is Easter really about? <Icon name="arrow" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad !pt-12">
          <div className="container-x">
            <div className="mx-auto max-w-5xl">
              <div className="no-print mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {HOW.map(([title, text]) => (
                  <div key={title} className="rounded-2xl border border-white/10 bg-white/[.03] p-5">
                    <p className="font-bold text-white">{title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/70">{text}</p>
                  </div>
                ))}
              </div>
              <h2 className="sr-only">The 8 days</h2>
              <ReadingPlan plan={HOLY_WEEK_PLAN} storageKey="jfm-holy-week-plan" doneText="You've walked through Holy Week. He is risen!" />
            </div>

            <div className="no-print ring-glow mx-auto mt-16 max-w-4xl rounded-[2.2rem] border border-gold/20 bg-gradient-to-br from-gold/[.1] via-white/[.035] to-ember/[.09] p-8 text-center sm:p-12">
              <Icon name="spark" className="mx-auto h-9 w-9 text-gold" />
              <h2 className="mt-5 font-display text-3xl font-bold uppercase tracking-[-.04em] text-white sm:text-5xl">Why He died. Why it matters.</h2>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/70">
                Jesus died for our sins and rose again, so that anyone who
                trusts Him can be forgiven and know God. If you&apos;re exploring
                faith this Easter, start here.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/know-jesus" className="button-primary">
                  Know Jesus <Icon name="arrow" className="h-4 w-4" />
                </Link>
                <Link href="/blog/why-did-jesus-die" className="button-secondary">Why did Jesus die?</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
