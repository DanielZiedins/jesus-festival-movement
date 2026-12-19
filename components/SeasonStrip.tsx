import SeasonPanel from "./SeasonPanel";
import { currentSeason } from "@/lib/season";

/** Homepage strip for the current season (Advent/Christmas, then New Year); renders nothing otherwise. */
export default function SeasonStrip() {
  const season = currentSeason();
  if (!season) return null;
  return (
    <section aria-labelledby="home-season-heading" className="section-pad !py-14">
      <div className="container-x">
        <div className="rounded-3xl border border-gold/25 bg-gradient-to-br from-gold/[.08] via-white/[.02] to-ember/[.06] p-6 sm:p-8">
          <SeasonPanel season={season} headingId="home-season-heading" wide />
        </div>
      </div>
    </section>
  );
}
