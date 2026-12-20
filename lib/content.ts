export const SITE = {
  name: "Jesus Festival Movement",
  shortName: "Jesus Festival",
  url: "https://www.jesusfestivalmovement.com",
  email: "Hello@JesusFestival.ca",
  tagline:
    "From Hamilton, Ontario to the nations, helping cities lift up Jesus, preach the Gospel, and spark movements that last.",
  description:
    "Jesus Festival Movement helps cities gather the Church, lift up Jesus, proclaim the Gospel, celebrate baptisms, and build lasting local outreach.",
} as const;

export const FAQS = [
  {
    question: "What is a Jesus Festival?",
    answer:
      "A Jesus Festival is a public, Christ-centred gathering where local churches and ministries unite for worship, clear Gospel proclamation, prayer, baptisms, outreach, and lasting discipleship.",
  },
  {
    question: "How can I bring Jesus Festival to my city?",
    answer:
      "Begin with prayer, gather a small group of trusted local leaders, and send us a message. You do not need a finished plan. We will help you discern the next faithful step.",
  },
  {
    question: "Do I need to be a pastor or ministry leader?",
    answer:
      "No. Many movements begin with one person who carries a burden for their city. Healthy local church relationships matter, and we can help you begin building that unity.",
  },
  {
    question: "Where did the Jesus Festival Movement begin?",
    answer:
      "The movement began in Hamilton, Ontario, Canada, and expanded into Niagara with a vision to help cities and nations lift up Jesus together.",
  },
] as const;

export const MOVEMENT_FACTS = [
  {
    question: "What is Jesus Festival Movement?",
    answer:
      "Jesus Festival Movement is a Christ-centred movement that helps local churches, ministries, and believers gather their city around worship, clear Gospel proclamation, prayer, baptisms, outreach, and lasting discipleship.",
  },
  {
    question: "Where did Jesus Festival Movement begin?",
    answer:
      "Jesus Festival Movement began in Hamilton, Ontario, Canada, and the vision expanded into Niagara with a heart to serve cities and nations.",
  },
  {
    question: "What happens at a Jesus Festival?",
    answer:
      "Each local expression is rooted in worship, the Gospel, prayer, baptisms, practical outreach, church unity, and clear next steps into local community and discipleship.",
  },
  {
    question: "Who started Jesus Festival Movement?",
    answer:
      "Jesus Festival Movement grew out of the ministry of Daniel and Katie Ziedins in Hamilton, Ontario, who began weekly street evangelism there in 2014 through Love on Hamilton. They serve with e3 Canada and I Am Second.",
  },
  {
    question: "How can someone start a Jesus Festival in their city?",
    answer:
      "Start with prayer, gather a few humble and trusted local leaders, listen to your city, and contact the Jesus Festival Movement team for a conversation about the next faithful step.",
  },
] as const;

export const STARTER_GUIDE_FAQS = [
  {
    question: "Do I need a complete event plan before I reach out?",
    answer:
      "No. A clear burden for your city, prayer, and a few trusted people are enough to begin the conversation. The first goal is discernment, not a finished production plan.",
  },
  {
    question: "What should a first Jesus Festival team focus on?",
    answer:
      "Focus on prayer, healthy local church relationships, a realistic location conversation, practical hospitality, and a follow-up path for every person who responds.",
  },
  {
    question: "How do we make sure the festival has lasting impact?",
    answer:
      "Plan for the days after the gathering from the beginning: prayer, trained follow-up leaders, consent-based connection, and warm introductions to healthy local churches and discipleship.",
  },
] as const;

export const MOVEMENT_STAGES = [
  {
    number: "01",
    city: "Hamilton",
    region: "Ontario, Canada",
    label: "Where it began",
    description:
      "A step of faith became a public celebration of Jesus through worship, Gospel proclamation, baptisms, outreach, and church unity. In 2026, early reports counted 70+ people giving their lives to Jesus and 50+ baptisms in the park.",
    link: "https://JesusFestival.ca",
    linkLabel: "JesusFestival.ca",
    imageAlt: "A festival crowd gathering in worship",
    imagePosition: "center",
    imageKicker: "Where it began",
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1600&q=85",
  },
  {
    number: "02",
    city: "Niagara",
    region: "Ontario, Canada",
    label: "The vision expands",
    description:
      "Worship in the Wild carried the same heart into Niagara Falls: two free days of worship, the Gospel and church unity at the Fallsview Event Grounds, June 19–20, 2026.",
    link: "https://JesusFestivalNiagara.com",
    linkLabel: "JesusFestivalNiagara.com",
    imageAlt: "Aerial view of Horseshoe Falls in Niagara Falls, Ontario",
    imagePosition: "center",
    imageKicker: "Niagara Falls, Ontario",
    image: "/images/niagara-falls-aerial.jpg",
  },
  {
    number: "03",
    city: "Akuse",
    region: "Eastern Region, Ghana",
    // label / imageKicker / linkLabel are fallbacks: Festivals.tsx derives the
    // live values from lib/events so this card never goes stale.
    eventSlug: "akuse",
    label: "Happening next · 3–4 Sept 2026",
    description:
      "The movement reaches West Africa. Two days of worship, the Word and prayer at Akuse Taxi Station with Rev. Ezekiel Ashiley: free, open to all, and streaming live to the world.",
    link: "/akuse",
    linkLabel: "Festival details & live stream",
    imageAlt: "An open-air festival crowd bathed in warm golden stage light",
    imagePosition: "center",
    imageKicker: "Akuse, Ghana · Sept 3–4",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1600&q=85",
  },
  {
    number: "04",
    city: "The Nations",
    region: "Your city could be next",
    label: "The invitation",
    description:
      "We are believing for local expressions in cities and nations, each rooted in prayer, local unity, clear Gospel proclamation, and lasting fruit.",
    link: "#contact",
    linkLabel: "Start the conversation",
    imageAlt: "Earth at night with city lights viewed from space",
    imagePosition: "center",
    imageKicker: "One name · every nation",
    image: "/images/nations-earth-cinematic.png",
  },
] as const;

export const FESTIVAL_ELEMENTS = [
  {
    title: "Worship",
    description: "One sound rising across a city to lift up the name of Jesus.",
    icon: "music",
  },
  {
    title: "Gospel",
    description: "A clear, courageous invitation to know and follow Jesus.",
    icon: "megaphone",
  },
  {
    title: "Baptisms",
    description: "New life celebrated publicly in the middle of the gathering.",
    icon: "water",
  },
  {
    title: "Prayer",
    description: "Space for healing, ministry, encounter, and response.",
    icon: "pray",
  },
  {
    title: "Unity",
    description: "Churches and ministries serving together with Jesus at the center.",
    icon: "hands",
  },
  {
    title: "Outreach",
    description: "Believers equipped to carry the Gospel into streets and neighborhoods.",
    icon: "globe",
  },
  {
    title: "Community",
    description: "A welcoming, family-friendly celebration in the heart of the city.",
    icon: "spark",
  },
  {
    title: "Discipleship",
    description: "Ongoing local relationships that continue when the stage comes down.",
    icon: "sprout",
  },
] as const;

export const SIMPLE_STEPS = [
  {
    number: "01",
    title: "Pray",
    description: "Ask God for His heart and timing for your city.",
  },
  {
    number: "02",
    title: "Gather a few",
    description: "Invite a small, humble team who carries the same burden.",
  },
  {
    number: "03",
    title: "Reach out",
    description: "Tell us what God is putting on your heart. No polished plan required.",
  },
  {
    number: "04",
    title: "Walk it out together",
    description: "We will help you discern, prepare, build unity, launch, and keep going.",
  },
] as const;

/**
 * Real, published testimonies only — verbatim from JesusFestival.ca's own
 * Jesus Festival Hamilton 2026 report (FRUIT_SOURCE). Never paraphrase these
 * or add anonymous "a new believer said" quotes: an invented testimony on a
 * Gospel site undermines every true one next to it.
 */
export const TESTIMONIES = [
  {
    quote: "I was lost. Who would have thought Jesus led me here!",
    name: "Shared at the baptism tank",
    place: "Jesus Festival Hamilton 2026",
  },
  {
    quote: "My back is healed!",
    name: "Said coming up out of the water",
    place: "Jesus Festival Hamilton 2026",
  },
  {
    quote: "I have no desire for my vape anymore and threw it away.",
    name: "Shared at the baptism tank",
    place: "Jesus Festival Hamilton 2026",
  },
] as const;

/** Early reports published by the organisers — always label them as such. */
export const FRUIT = [
  { value: "70+", label: "gave their lives to Jesus" },
  { value: "50+", label: "baptized in the park" },
  { value: "3,000+", label: "free hot dogs & drinks" },
  { value: "2", label: "nights of altar calls" },
] as const;

export const FRUIT_SOURCE = {
  label: "Early reports, Jesus Festival Hamilton 2026 · JesusFestival.ca",
  href: "https://www.jesusfestival.ca/news/thank-you-hamilton-jesus-festival-2026",
} as const;

export const MAP_MARKERS = [
  { name: "Hamilton", x: 25.4, y: 35.5, status: "origin" },
  { name: "Niagara", x: 26.2, y: 36.6, status: "active" },
  { name: "Akuse", x: 48.4, y: 47.4, status: "upcoming" },
  { name: "Your city", x: 49, y: 31, status: "invitation" },
  { name: "The nations", x: 70, y: 47, status: "invitation" },
] as const;

/**
 * The people behind the movement — one definition for both the /about section
 * and the Organization schema's `founder`, so the two can never disagree.
 * Everything here comes from kd-ziedins.com, their own public site.
 */
/**
 * Last real content change for each hand-listed page (from git history,
 * ignoring styling-only commits). Update the date when you change what a page
 * says — the sitemap reports it to search engines as lastmod.
 */
export const PAGE_UPDATED: Record<string, string> = {
  "/": "2026-10-13",
  "/festivals": "2026-10-17",
  "/about": "2026-10-06",
  "/start-a-jesus-festival": "2026-10-18",
  "/start-a-jesus-festival/playbook": "2026-11-05",
  "/resources": "2026-12-20",
  "/resources/prayer-walk": "2026-09-23",
  "/resources/response-team": "2026-10-14",
  "/resources/advent-prayer-guide": "2026-11-04",
  "/resources/christmas-invitation": "2026-11-16",
  "/resources/gospel-of-john-reading-plan": "2026-11-17",
  "/resources/christmas-story-reading-plan": "2026-12-08",
  "/resources/holy-week-reading-plan": "2026-12-20",
  "/shop": "2026-09-23",
  "/stories/kingdom-shop": "2026-09-24",
  "/answers": "2026-12-20",
  "/glossary": "2026-12-20",
  "/know-jesus": "2026-11-16",
  "/network": "2026-10-07",
  "/privacy": "2026-10-02",
};

export const FOUNDERS = [
  {
    id: "daniel-ziedins",
    name: "Daniel Ziedins",
    role: "Kingdom builder & evangelist",
    bio: "A husband, dad and evangelist from Hamilton who has been building things since he was twelve. Alongside the Jesus Festival he started Love on The World, Thy Kingdom Network and Seek First, all aimed at helping people encounter Jesus and live a life that counts.",
    url: "https://www.danielziedins.com",
    sameAs: ["https://www.danielziedins.com", "https://www.kd-ziedins.com"],
  },
  {
    id: "katie-ziedins",
    name: "Katie Ziedins",
    role: "Photographer, evangelist & mama",
    bio: "A wife, mama and photographer who runs Katie Nicolle Photography and is as at home praying with someone on the street as behind a camera. Her heart is evangelism, prayer, and helping others walk boldly in who God made them to be.",
    url: "https://www.kd-ziedins.com",
    sameAs: ["https://www.kd-ziedins.com", "https://www.instagram.com/katienicollephotography/"],
  },
] as const;
