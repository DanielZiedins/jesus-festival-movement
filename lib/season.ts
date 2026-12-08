/**
 * Seasonal resources, shown only while they're timely. Both the Journal and
 * the homepage revalidate daily, so these appear and retire on their own.
 */
export const CHRISTMAS_SEASON = [
  { label: "Free printable", title: "Advent prayer guide for your city", href: "/resources/advent-prayer-guide" },
  { label: "The season", title: "What is Advent?", href: "/blog/what-is-advent" },
  { label: "At home", title: "How to celebrate Advent as a family", href: "/blog/how-to-celebrate-advent-as-a-family" },
  { label: "The story", title: "The true meaning of Christmas", href: "/blog/the-true-meaning-of-christmas" },
  { label: "Outreach", title: "Christmas outreach ideas for churches", href: "/blog/christmas-outreach-ideas-for-churches" },
  { label: "Free tool", title: "Christmas invitation card maker", href: "/resources/christmas-invitation" },
  { label: "Invite", title: "How to invite someone to church at Christmas", href: "/blog/how-to-invite-someone-to-church-at-christmas" },
  { label: "First time?", title: "Going to church on Christmas Eve: what to expect", href: "/blog/going-to-church-on-christmas-eve-for-the-first-time" },
  { label: "Reading plan", title: "The Christmas story in 12 days", href: "/resources/christmas-story-reading-plan" },
  { label: "The Bible", title: "Where is the Christmas story in the Bible?", href: "/blog/where-is-the-christmas-story-in-the-bible" },
  { label: "At the table", title: "How to talk about Jesus at Christmas dinner", href: "/blog/how-to-talk-about-jesus-at-christmas-dinner" },
  { label: "Hard season", title: "Lonely at Christmas? You're not alone", href: "/blog/lonely-at-christmas" },
] as const;

/** November 1 to December 25. */
export function inChristmasSeason(now = new Date()): boolean {
  const m = now.getUTCMonth();
  return m === 10 || (m === 11 && now.getUTCDate() <= 25);
}

/** Advent Sunday: the fourth Sunday before Christmas Day (as a UTC date). */
export function adventSunday(year: number): Date {
  const christmas = new Date(Date.UTC(year, 11, 25));
  const dow = christmas.getUTCDay();
  const lastSunday = new Date(Date.UTC(year, 11, 25 - (dow === 0 ? 7 : dow)));
  return new Date(Date.UTC(year, 11, lastSunday.getUTCDate() - 21));
}

export const ADVENT_THEMES = ["Hope", "Peace", "Joy", "Love"] as const;

/**
 * Today's calendar date in Toronto as a UTC-midnight Date, so comparisons
 * with adventSunday() are day-accurate for the people this site serves
 * (a bare `new Date()` flips at 7–8 pm Eastern).
 */
function torontoToday(now: Date): Date {
  const [y, m, d] = now
    .toLocaleDateString("en-CA", { timeZone: "America/Toronto" })
    .split("-")
    .map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export type AdventStatus =
  | { phase: "before"; days: number; starts: Date }
  | { phase: "week"; week: 1 | 2 | 3 | 4; theme: (typeof ADVENT_THEMES)[number]; daysToChristmas: number }
  | { phase: "christmas" }
  | { phase: "off" };

/** Where we are in Advent right now. Shown from Nov 1 to Dec 25. */
export function adventStatus(now = new Date()): AdventStatus {
  const today = torontoToday(now);
  const y = today.getUTCFullYear();
  const start = adventSunday(y);
  const christmas = new Date(Date.UTC(y, 11, 25));
  const day = 86_400_000;
  if (today.getTime() === christmas.getTime()) return { phase: "christmas" };
  if (today > christmas || today.getUTCMonth() < 10) return { phase: "off" };
  if (today < start) return { phase: "before", days: Math.round((start.getTime() - today.getTime()) / day), starts: start };
  const week = Math.min(4, Math.floor((today.getTime() - start.getTime()) / (7 * day)) + 1) as 1 | 2 | 3 | 4;
  return {
    phase: "week",
    week,
    theme: ADVENT_THEMES[week - 1],
    daysToChristmas: Math.round((christmas.getTime() - today.getTime()) / day),
  };
}
