import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/JsonLd";
import PrintButton from "@/components/PrintButton";
import ReadingPlan from "@/components/ReadingPlan";
import { SITE } from "@/lib/content";
import { CHRISTMAS_PLAN } from "@/lib/christmas-plan";

const PATH = "/resources/christmas-story-reading-plan";
const URL = `${SITE.url}${PATH}`;

const HOW = [
  ["Start December 13", "Twelve short readings finish on Christmas Eve — or start any day and go at your own pace."],
  ["Ask the question", "Each day has one question. Write a sentence in reply, or talk it over with someone."],
  ["Pray what you read", "Turn it into a short prayer: thank God, ask Him, or tell Him honestly where you are."],
  ["Read it together", "Each reading takes about five minutes — perfect around the dinner table or at bedtime with children."],
] as const;

export const metadata: Metadata = {
  title: "The Christmas Story Reading Plan: 12 Days to Christmas (Free)",
  description:
    "A free 12-day Advent reading plan through the Christmas story — from Isaiah's promise to the birth of Jesus in Luke and Matthew. A short reading, key verse and one question each day, December 13 to Christmas Eve. Tick it off or print it.",
  keywords: [
    "christmas story reading plan",
    "advent bible reading plan",
    "12 days of christmas bible readings",
    "christmas bible reading plan for families",
    "printable advent reading plan",
    "where is the christmas story in the bible",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: URL,
    title: "The Christmas Story in 12 Days — Jesus Festival Movement",
    description: "Twelve short readings from Isaiah, Luke, Matthew and John, finishing on Christmas Eve.",
  },
};

const ld = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HowTo",
      "@id": `${URL}#plan`,
      name: "Read the Christmas story in 12 days",
      description: "Twelve short Bible readings from Isaiah, Luke, Matthew and John, with a key verse and a reflection question each day.",
      totalTime: "P12D",
      step: CHRISTMAS_PLAN.map((d) => ({
        "@type": "HowToStep",
        position: d.day,
        name: `Day ${d.day}: ${d.ref} — ${d.title}`,
        text: `Read ${d.ref}. Key verse: ${d.key}. ${d.ask}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE.name, item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Resources", item: `${SITE.url}/resources` },
        { "@type": "ListItem", position: 3, name: "Christmas Story Reading Plan", item: URL },
      ],
    },
  ],
};

export default function ChristmasPlanPage() {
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
              <p className="text-xs font-bold uppercase tracking-[.3em] text-gold">A free Advent reading plan</p>
              <h1 className="mt-5 font-display text-[clamp(2.8rem,7.5vw,6rem)] font-bold uppercase leading-[.88] tracking-[-.05em] text-white">
                The Christmas story{" "}
                <span className="block text-gradient-gold">in 12 days.</span>
              </h1>
              <p className="mt-7 max-w-3xl text-xl leading-relaxed text-white/75">
                From Isaiah&apos;s promise to the manger and the wise men — twelve
                short readings that finish on Christmas Eve. &ldquo;Good news of
                great joy that will be for all the people&rdquo; (Luke 2:10).
              </p>
              <div className="no-print mt-8 flex flex-col gap-3 sm:flex-row">
                <PrintButton label="Print the plan" />
                <Link href="/blog/how-to-celebrate-advent-as-a-family" className="button-secondary">
                  Advent at home: family ideas <Icon name="arrow" className="h-4 w-4" />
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
              <h2 className="sr-only">The 12 days</h2>
              <ReadingPlan plan={CHRISTMAS_PLAN} storageKey="jfm-christmas-plan" doneText="You've read the whole Christmas story. Merry Christmas!" />
            </div>

            <div className="no-print ring-glow mx-auto mt-16 max-w-4xl rounded-[2.2rem] border border-gold/20 bg-gradient-to-br from-gold/[.1] via-white/[.035] to-ember/[.09] p-8 text-center sm:p-12">
              <Icon name="spark" className="mx-auto h-9 w-9 text-gold" />
              <h2 className="mt-5 font-display text-3xl font-bold uppercase tracking-[-.04em] text-white sm:text-5xl">Why He came.</h2>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/70">
                The baby in the manger grew up, died for us and rose again. If
                you&apos;re exploring faith this Christmas, start here.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/know-jesus" className="button-primary">
                  Know Jesus <Icon name="arrow" className="h-4 w-4" />
                </Link>
                <Link href="/blog/the-true-meaning-of-christmas" className="button-secondary">The true meaning of Christmas</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
