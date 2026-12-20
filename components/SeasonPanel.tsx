import Icon from "./ui/Icon";
import AdventNow from "./AdventNow";
import NewYearNow from "./NewYearNow";
import EasterNow from "./EasterNow";
import { SEASONS, type SeasonKey } from "@/lib/season";

/**
 * The seasonal panel shared by the homepage and the Journal: a heading, the
 * live "where are we now" card, and the season's guides. Callers decide
 * whether a season is active (see currentSeason).
 */
export default function SeasonPanel({ season, headingId, wide = false }: { season: SeasonKey; headingId: string; wide?: boolean }) {
  const s = SEASONS[season];
  return (
    <>
      <h2 id={headingId} className="font-display text-2xl font-bold text-white sm:text-3xl">
        This season: <span className="text-gradient-gold">{s.accent}</span>
      </h2>
      <p className="mt-2 max-w-2xl text-white/70">{s.blurb}</p>
      <div className="mt-5">{season === "christmas" ? <AdventNow /> : season === "easter" ? <EasterNow /> : <NewYearNow />}</div>
      <ul className={`mt-5 grid gap-3 sm:grid-cols-2 ${wide ? "lg:grid-cols-4" : ""}`}>
        {s.items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/20 p-4 transition hover:border-gold/40"
            >
              <span>
                <span className="block text-xs font-bold uppercase tracking-[0.18em] text-gold-400">{item.label}</span>
                <span className="mt-1 block font-semibold leading-snug text-white">{item.title}</span>
              </span>
              <Icon name="arrow" className="h-4 w-4 shrink-0 text-gold transition-transform group-hover:translate-x-1" />
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
