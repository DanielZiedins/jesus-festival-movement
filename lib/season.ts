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

/** After Christmas and through January: fresh starts and follow-up. */
export const NEW_YEAR_SEASON = [
  { label: "New year", title: "How to start the new year with God", href: "/blog/how-to-start-the-new-year-with-god" },
  { label: "Reading plan", title: "21 days in the Gospel of John", href: "/resources/gospel-of-john-reading-plan" },
  { label: "After Christmas", title: "Felt something at church this Christmas?", href: "/blog/felt-something-at-church-this-christmas" },
  { label: "For churches", title: "How to follow up with Christmas visitors", href: "/blog/how-to-follow-up-with-christmas-visitors" },
  { label: "New believer", title: "I just became a Christian: what now?", href: "/blog/i-just-became-a-christian-what-now" },
  { label: "Prayer", title: "How to pray: a simple guide", href: "/blog/how-to-pray-a-simple-guide-for-beginners" },
  { label: "The Bible", title: "How to read the Bible for the first time", href: "/blog/how-to-read-the-bible-for-the-first-time" },
  { label: "Together", title: "How to start a small group Bible study", href: "/blog/how-to-start-a-small-group-bible-study" },
] as const;

/** Lent, Holy Week and Easter: the other great season for inviting people. */
export const EASTER_SEASON = [
  { label: "The season", title: "What is Lent?", href: "/blog/what-is-lent" },
  { label: "Reading plan", title: "Holy Week in 8 days", href: "/resources/holy-week-reading-plan" },
  { label: "The story", title: "What is Easter really about?", href: "/blog/what-is-easter-really-about" },
  { label: "Outreach", title: "Easter outreach ideas for churches", href: "/blog/easter-outreach-ideas-for-churches" },
  { label: "The cross", title: "Why did Jesus die?", href: "/blog/why-did-jesus-die" },
  { label: "The good news", title: "What is the gospel?", href: "/blog/what-is-the-gospel" },
  { label: "Prayer", title: "How to pray for your city", href: "/blog/how-to-pray-for-your-city" },
  { label: "Respond", title: "Know Jesus", href: "/know-jesus" },
] as const;

export type SeasonKey = "christmas" | "newyear" | "easter";

const DAY = 86_400_000;

/**
 * Easter Sunday (Western churches) as a UTC date: the anonymous Gregorian
 * computus. 2027 → Mar 28, 2028 → Apr 16, 2029 → Apr 1.
 */
export function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day));
}

/** Ash Wednesday: 46 days before Easter Sunday. */
export function ashWednesday(year: number): Date {
  return new Date(easterSunday(year).getTime() - 46 * DAY);
}

/** Which seasonal panel to show today (Toronto date), if any. */
export function currentSeason(now = new Date()): SeasonKey | null {
  const t = torontoToday(now);
  const m = t.getUTCMonth();
  const d = t.getUTCDate();
  if (m === 10 || (m === 11 && d <= 25)) return "christmas";
  if ((m === 11 && d >= 26) || m === 0) return "newyear";
  // Two weeks before Ash Wednesday through the Sunday after Easter.
  const y = t.getUTCFullYear();
  const from = ashWednesday(y).getTime() - 14 * DAY;
  const to = easterSunday(y).getTime() + 7 * DAY;
  if (t.getTime() >= from && t.getTime() <= to) return "easter";
  return null;
}

export const SEASONS = {
  christmas: {
    accent: "Advent & Christmas",
    blurb: "One of the few seasons when people who never think about church are open to it. Pray, then invite.",
    items: CHRISTMAS_SEASON,
  },
  newyear: {
    accent: "A fresh start",
    blurb: "January is when people decide to change. Start the year with Jesus, and help the people who visited at Christmas take a next step.",
    items: NEW_YEAR_SEASON,
  },
  easter: {
    accent: "Lent & Easter",
    blurb: "The cross and the empty tomb are the heart of the gospel, and Easter is when many people are open to hearing it. Pray, read, then invite.",
    items: EASTER_SEASON,
  },
} as const;

/** November 1 to December 25 (Toronto date). */
export function inChristmasSeason(now = new Date()): boolean {
  return currentSeason(now) === "christmas";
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

export type NewYearStatus =
  | { phase: "before"; days: number }
  | { phase: "john"; day: number }
  | { phase: "after" }
  | { phase: "off" };

/**
 * The new-year season's live panel: a countdown to January 1, then today's
 * chapter of the 21-day John plan (Jan 1 to 21), then "what next".
 */
export function newYearStatus(now = new Date()): NewYearStatus {
  const t = torontoToday(now);
  const m = t.getUTCMonth();
  const d = t.getUTCDate();
  if (m === 11 && d >= 26) return { phase: "before", days: 32 - d };
  if (m === 0 && d <= 21) return { phase: "john", day: d };
  if (m === 0) return { phase: "after" };
  return { phase: "off" };
}

export type EasterStatus =
  | { phase: "before"; days: number }
  | { phase: "lent"; week: number; daysToEaster: number }
  | { phase: "holyweek"; day: number; name: string }
  | { phase: "easter" }
  | { phase: "after" }
  | { phase: "off" };

const HOLY_WEEK = ["Palm Sunday", "Monday of Holy Week", "Tuesday of Holy Week", "Wednesday of Holy Week", "Maundy Thursday", "Good Friday", "Holy Saturday"];

/** Where we are between Ash Wednesday and the week after Easter (Toronto date). */
export function easterStatus(now = new Date()): EasterStatus {
  const t = torontoToday(now);
  const y = t.getUTCFullYear();
  const easter = easterSunday(y).getTime();
  const ash = ashWednesday(y).getTime();
  const x = t.getTime();
  if (x < ash - 14 * DAY || x > easter + 7 * DAY) return { phase: "off" };
  if (x < ash) return { phase: "before", days: Math.round((ash - x) / DAY) };
  if (x === easter) return { phase: "easter" };
  if (x > easter) return { phase: "after" };
  const palm = easter - 7 * DAY;
  if (x >= palm) {
    const day = Math.round((x - palm) / DAY) + 1;
    return { phase: "holyweek", day, name: HOLY_WEEK[day - 1] };
  }
  return { phase: "lent", week: Math.floor((x - ash) / (7 * DAY)) + 1, daysToEaster: Math.round((easter - x) / DAY) };
}
