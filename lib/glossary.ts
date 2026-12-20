/**
 * Plain-language definitions of the words this site uses, each pointing at the
 * guide that goes deeper. One source for /glossary, its DefinedTermSet schema
 * and llms.txt, so a definition is only ever written once.
 *
 * Keep each definition consistent with the guide it links to — answer engines
 * quote these directly.
 */
export type Term = {
  id: string;
  term: string;
  definition: string;
  ref?: string;
  href?: string;
  linkLabel?: string;
};

export const GLOSSARY: Term[] = [
  {
    id: "advent",
    term: "Advent",
    definition:
      "The season of preparation before Christmas, from the Latin adventus, meaning coming or arrival. It begins on the fourth Sunday before Christmas and looks back to Jesus' birth and forward to His return; many churches mark its Sundays with hope, peace, joy and love.",
    ref: "Isaiah 9:6",
    href: "/blog/what-is-advent",
    linkLabel: "What is Advent?",
  },
  {
    id: "altar-call",
    term: "Altar call",
    definition:
      "An invitation, usually at the end of a Gospel message, for people to respond publicly to Jesus: to give their life to Him, come back to Him, or ask for prayer. At an outdoor event it usually means walking to the front or to a prayer tent, where a trained team member meets them.",
    href: "/blog/how-to-give-an-altar-call-at-an-outdoor-event",
    linkLabel: "How to give an altar call",
  },
  {
    id: "apologetics",
    term: "Apologetics",
    definition:
      "Giving reasons for the Christian faith: explaining why it is true and makes sense, and answering honest questions and objections. From the Greek apologia, a reasoned defence; it has nothing to do with apologising. Done well, it is gentle, respectful and points people to Jesus.",
    ref: "1 Peter 3:15",
    href: "/blog/how-to-answer-hard-questions-about-faith",
    linkLabel: "Answering hard questions",
  },
  {
    id: "baptism",
    term: "Baptism",
    definition:
      "Being immersed in water as a public declaration that you have died to your old life and been raised to new life in Jesus. It doesn't save you (faith in Christ does), but Jesus commanded it of His followers as the normal first step of obedience.",
    ref: "Romans 6:4",
    href: "/blog/what-is-baptism",
    linkLabel: "What is baptism?",
  },
  {
    id: "born-again",
    term: "Born again",
    definition:
      "Jesus' phrase for the new spiritual life God gives a person who turns from sin and trusts Him. It isn't turning over a new leaf by effort; it is a fresh start worked by the Holy Spirit, and Jesus said it is how anyone enters the Kingdom of God.",
    ref: "John 3:3",
    href: "/blog/i-just-became-a-christian-what-now",
    linkLabel: "Your first 30 days",
  },
  {
    id: "discipleship",
    term: "Discipleship",
    definition:
      "Following Jesus day by day, and helping others do the same: learning His teaching, obeying it, and growing in a church family. Evangelism is the doorway; discipleship is the house. The Great Commission is to make disciples, not just decisions.",
    ref: "Matthew 28:19–20",
    href: "/blog/what-is-discipleship",
    linkLabel: "What is discipleship?",
  },
  {
    id: "easter",
    term: "Easter",
    definition:
      "The celebration of Jesus rising from the dead, the oldest and most important festival of the Christian year. It falls on a Sunday in March or April and follows Good Friday, when Christians remember His death on the cross.",
    ref: "Matthew 28:6",
    href: "/blog/what-is-easter-really-about",
    linkLabel: "What is Easter really about?",
  },
  {
    id: "evangelism",
    term: "Evangelism",
    definition:
      "Sharing the good news of Jesus (that God loves us, that Jesus died for our sins and rose again, and that anyone who turns from sin and trusts Him as Lord is forgiven and made new) and inviting people to respond. From the Greek euangelion, meaning good news.",
    ref: "Romans 1:16",
    href: "/blog/what-is-evangelism",
    linkLabel: "What is evangelism?",
  },
  {
    id: "follow-up",
    term: "Follow-up",
    definition:
      "Caring for people after they respond to the Gospel: a personal contact within days, an invitation to a local church, and one simple first step such as reading the Gospel of John. It is what turns a decision into a disciple.",
    href: "/blog/how-to-follow-up-with-a-new-believer",
    linkLabel: "The first 48 hours",
  },
  {
    id: "gospel",
    term: "Gospel",
    definition:
      "The good news of Jesus Christ: God loves us; sin separates us from Him; Jesus, God's Son, died in our place and rose again; and anyone who turns from sin and trusts Him as Lord is forgiven and given new life.",
    ref: "1 Corinthians 15:3–4",
    href: "/blog/what-is-the-gospel",
    linkLabel: "What is the Gospel?",
  },
  {
    id: "gospel-tract",
    term: "Gospel tract",
    definition:
      "A short printed leaflet, card or link that explains the Gospel so someone can read it in their own time, ideally with a next step such as a website or local church. Most helpful as a companion to a real conversation.",
    href: "/blog/gospel-tracts-do-they-still-work",
    linkLabel: "Using Gospel tracts well",
  },
  {
    id: "grace",
    term: "Grace",
    definition:
      "God's undeserved kindness: His favour, forgiveness and help given freely to people who could never earn them. Christians are saved by grace through faith in Jesus, not by good works, and grace then changes how they live.",
    ref: "Ephesians 2:8–9",
    href: "/blog/what-is-grace",
    linkLabel: "What is grace?",
  },
  {
    id: "great-commission",
    term: "Great Commission",
    definition:
      "Jesus' final instruction to His followers to go and make disciples of all nations, baptizing them and teaching them to obey everything He commanded. It applies both to the ends of the earth and to your own street.",
    ref: "Matthew 28:19–20",
    href: "/blog/great-commission-in-numbers",
    linkLabel: "The Great Commission today",
  },
  {
    id: "holy-spirit",
    term: "Holy Spirit",
    definition:
      "God Himself: the third person of the Trinity with the Father and the Son. Not an impersonal force but a person who gives new birth, lives in every Christian, helps them pray and understand the Bible, makes them more like Jesus and gives courage to share the Gospel.",
    ref: "Acts 1:8",
    href: "/blog/who-is-the-holy-spirit",
    linkLabel: "Who is the Holy Spirit?",
  },
  {
    id: "holy-week",
    term: "Holy Week",
    definition:
      "The week before Easter, when Christians remember the last days of Jesus' life: His entry into Jerusalem on Palm Sunday, the Last Supper on Maundy Thursday, His crucifixion on Good Friday and His resurrection on Easter Sunday.",
    ref: "Mark 11–16",
    href: "/resources/holy-week-reading-plan",
    linkLabel: "Holy Week reading plan",
  },
  {
    id: "incarnation",
    term: "Incarnation",
    definition:
      "The Christian belief that God the Son became a real human being in Jesus, fully God and fully human, without ceasing to be God. From the Latin for in flesh. It is what Christmas celebrates: God came near, as Immanuel, God with us.",
    ref: "John 1:14",
    href: "/blog/the-true-meaning-of-christmas",
    linkLabel: "The true meaning of Christmas",
  },
  {
    id: "jesus-festival",
    term: "Jesus Festival",
    definition:
      "A free, public, outdoor Gospel celebration where churches across a city come together for worship, testimonies, clear preaching of the Gospel, prayer, and often baptisms, open to everyone, with no ticket and no collection.",
    href: "/blog/what-actually-happens-at-a-jesus-festival",
    linkLabel: "What happens at a Jesus Festival",
  },
  {
    id: "kingdom-of-god",
    term: "Kingdom of God",
    definition:
      "God's reign: His rule as King, and the righteousness, peace and joy that come wherever He reigns. It was the centre of Jesus' preaching: already present in Him, and coming in fullness when He returns. You enter it by being born again through faith in Jesus.",
    ref: "Mark 1:15",
    href: "/blog/what-is-the-kingdom-of-god",
    linkLabel: "What is the Kingdom of God?",
  },
  {
    id: "lent",
    term: "Lent",
    definition:
      "The season of about 40 days before Easter, from Ash Wednesday to Holy Saturday (Sundays aren't counted). Many Christians use it to pray, fast from something, give generously and prepare their hearts for Easter. It echoes Jesus' 40 days in the wilderness.",
    ref: "Matthew 4:1–2",
    href: "/blog/what-is-lent",
    linkLabel: "What is Lent?",
  },
  {
    id: "oikos",
    term: "Oikos",
    definition:
      "The New Testament word usually translated household. It means your whole relational world (family, friends, workmates and neighbours), the people God has already placed around you, and the people most likely to hear the Gospel from you.",
    href: "/blog/share-the-gospel-with-someone-you-already-know",
    linkLabel: "Sharing the Gospel with people you know",
  },
  {
    id: "open-air-preaching",
    term: "Open-air preaching",
    definition:
      "Proclaiming the Gospel in a public outdoor space (a park, a square, a street or a festival stage) to whoever is passing or gathered. Jesus taught crowds outdoors, and the apostles preached in streets and marketplaces.",
    ref: "Acts 17:17",
    href: "/blog/how-to-preach-the-gospel-outdoors",
    linkLabel: "How to preach outdoors",
  },
  {
    id: "prayer-walk",
    term: "Prayer walk",
    definition:
      "Praying while you walk through a neighbourhood, park or street, noticing people and places and praying for what you see. A simple way to begin loving and serving a city.",
    href: "/resources/prayer-walk",
    linkLabel: "The prayer walk guide",
  },
  {
    id: "repentance",
    term: "Repentance",
    definition:
      "Turning away from sin and toward God: a change of mind and direction, not just regret. In the Bible, repentance and faith in Jesus go together as the response to the Gospel.",
    ref: "Acts 3:19",
    href: "/know-jesus",
    linkLabel: "How to respond to Jesus",
  },
  {
    id: "response-team",
    term: "Response team",
    definition:
      "Trained believers, usually from partner churches, who care for people who respond to the Gospel at an event: welcoming them, listening, explaining the Gospel, praying together and offering a next step, always in pairs and with safeguarding in place.",
    href: "/resources/response-team",
    linkLabel: "The response team card",
  },
  {
    id: "resurrection",
    term: "Resurrection",
    definition:
      "Jesus rising bodily from the dead on the third day after His crucifixion, the event Christianity stands or falls on. It shows His death paid for sin and that death is defeated, and it is the promise that everyone who belongs to Him will be raised too.",
    ref: "1 Corinthians 15:3–4",
    href: "/blog/why-did-jesus-die",
    linkLabel: "Why did Jesus die?",
  },
  {
    id: "revival",
    term: "Revival",
    definition:
      "A season when God renews the spiritual life of His people by His Spirit (deep repentance, fresh love for Jesus and Scripture, earnest prayer and holy living), which often overflows into many unbelievers coming to faith.",
    ref: "Psalm 85:6",
    href: "/blog/what-is-revival",
    linkLabel: "What is revival?",
  },
  {
    id: "salvation",
    term: "Salvation",
    definition:
      "Being rescued by God from sin and its consequences, and brought into new, eternal life with Him. Christians believe salvation is a gift received by grace through faith in Jesus, who died and rose again, not something earned by good works.",
    ref: "Ephesians 2:8–9",
    href: "/blog/what-is-the-gospel",
    linkLabel: "What is the Gospel?",
  },
  {
    id: "street-evangelism",
    term: "Street evangelism",
    definition:
      "Starting conversations about Jesus with people in public places (parks, streets, markets), usually as a small team: offering prayer, listening, sharing a personal story and the Gospel, and inviting people to respond without pressure.",
    ref: "Luke 14:21",
    href: "/blog/street-evangelism-beginners-guide",
    linkLabel: "Street evangelism for beginners",
  },
  {
    id: "testimony",
    term: "Testimony",
    definition:
      "Your own story of what Jesus has done in your life: usually what life was like before, how He became real to you, and what is different now. Nobody can argue with what happened to you.",
    ref: "Revelation 12:11",
    href: "/blog/how-to-share-your-testimony",
    linkLabel: "How to share your testimony",
  },
];

/**
 * Glossary terms a piece of text actually uses, in order of first appearance.
 * Word-boundary matching, case-insensitive; HTML tags are ignored.
 */
export function termsIn(text: string, max = 6): Term[] {
  const plain = text.replace(/<[^>]+>/g, " ").toLowerCase();
  return GLOSSARY.map((t) => {
    const m = new RegExp(`\\b${t.term.toLowerCase().replace(/[-]/g, "[- ]")}s?\\b`).exec(plain);
    return { t, at: m ? m.index : -1 };
  })
    .filter((x) => x.at >= 0)
    .sort((a, b) => a.at - b.at)
    .slice(0, max)
    .map((x) => x.t);
}
