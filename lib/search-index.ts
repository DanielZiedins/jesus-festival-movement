import { SORTED_POSTS } from "@/lib/blog/posts";
import { ANSWERS } from "@/lib/answers";
import { GLOSSARY } from "@/lib/glossary";

/**
 * Everything /search can find, built from the same data the pages render —
 * so a new post, answer or glossary term is searchable the moment it exists.
 */
export type SearchItem = {
  kind: "Guide" | "Answer" | "Glossary" | "Page";
  title: string;
  text: string;
  href: string;
  /** Lowercased text the filter matches against. */
  hay: string;
};

const PAGES: Omit<SearchItem, "hay" | "kind">[] = [
  { title: "Know Jesus", text: "The good news of Jesus explained simply, honest answers to common doubts, and a prayer anyone can pray.", href: "/know-jesus" },
  { title: "Start a Jesus Festival", text: "A prayerful, practical way to begin a Gospel festival in your city, with free tools for your team.", href: "/start-a-jesus-festival" },
  { title: "The 13-step festival playbook", text: "Timelines, checklists and warnings for every stage of planning a Jesus Festival.", href: "/start-a-jesus-festival/playbook" },
  { title: "All Jesus Festivals", text: "Where Jesus Festivals have happened (Hamilton, Niagara and Akuse, Ghana) and what's next.", href: "/festivals" },
  { title: "Prayer walk guide", text: "A short, practical guide to prayer walking your city.", href: "/resources/prayer-walk" },
  { title: "Free resources", text: "Every free printable, guide and tool in one place.", href: "/resources" },
  { title: "Advent prayer guide", text: "A printable four-week Advent prayer guide for your city: Hope, Peace, Joy and Love.", href: "/resources/advent-prayer-guide" },
  { title: "Christmas invitation card maker", text: "Make a free printable Christmas invitation for your church or carol service, four cards per page.", href: "/resources/christmas-invitation" },
  { title: "Holy Week in 8 days", text: "A free Easter reading plan: eight readings from Mark, one for each day from Palm Sunday to Easter Sunday.", href: "/resources/holy-week-reading-plan" },
  { title: "The Christmas story in 12 days", text: "A free Advent reading plan: twelve short readings from Isaiah, Luke, Matthew and John, December 13 to Christmas Eve.", href: "/resources/christmas-story-reading-plan" },
  { title: "21 days in the Gospel of John", text: "A free reading plan: one chapter of John a day, with a key verse and one question. Tick it off or print it.", href: "/resources/gospel-of-john-reading-plan" },
  { title: "Response team training card", text: "A printable card for altar call and prayer teams: steps, a simple prayer, safeguarding.", href: "/resources/response-team" },
  { title: "About the movement", text: "The story, the people behind it, and what Jesus Festival Movement exists to do.", href: "/about" },
  { title: "Glossary", text: "Plain-language definitions of evangelism and Gospel festival terms.", href: "/glossary" },
  { title: "The network", text: "Sister projects across the Thy Kingdom Network.", href: "/network" },
  { title: "Jesus Festival Shop", text: "Apparel and gear that start conversations about Jesus.", href: "/shop" },
];

const strip = (s: string) => s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

export function searchIndex(): SearchItem[] {
  const items: SearchItem[] = [
    ...PAGES.map((p) => ({ ...p, kind: "Page" as const })),
    ...SORTED_POSTS.map((p) => ({
      kind: "Guide" as const,
      title: p.title,
      text: p.description,
      href: `/blog/${p.slug}`,
      extra: `${p.keywords.join(" ")} ${p.category} ${(p.faq ?? []).map((f) => f.q).join(" ")}`,
    })),
    ...ANSWERS.map((a) => ({
      kind: "Answer" as const,
      title: a.q,
      text: strip(a.short),
      href: `/answers#${a.id}`,
      extra: "",
    })),
    ...GLOSSARY.map((t) => ({
      kind: "Glossary" as const,
      title: t.term,
      text: t.definition,
      href: `/glossary#${t.id}`,
      extra: "definition meaning what is",
    })),
  ].map((i) => ({
    kind: i.kind,
    title: i.title,
    text: i.text,
    href: i.href,
    hay: `${i.title} ${i.text} ${"extra" in i ? i.extra : ""}`.toLowerCase(),
  }));
  return items;
}
