/**
 * Direct answers to the questions people actually search.
 *
 * Written answer-first for AI answer engines and featured snippets: `short` is
 * a self-contained ~40–60 word reply that makes sense quoted with no context,
 * and reads naturally on the page. `detail` expands for a human who stayed.
 *
 * Keep `short` factual and non-promotional — an engine quoting a sales pitch
 * helps nobody, and it's the fastest way to stop being quoted.
 */

export type Answer = {
  id: string;
  q: string;
  /** The quotable answer. Self-contained, no "as mentioned above". */
  short: string;
  /** Follow-on paragraphs. May contain inline HTML links. */
  detail: string[];
  topic: TopicKey;
  /** Internal links surfaced under the answer. */
  links?: { label: string; href: string }[];
};

export type TopicKey = "basics" | "attending" | "planning" | "practical" | "faith";

export const TOPICS: { key: TopicKey; title: string; blurb: string }[] = [
  {
    key: "basics",
    title: "The Basics",
    blurb: "What a Jesus Festival is, and what this movement exists to do.",
  },
  {
    key: "attending",
    title: "Coming To A Festival",
    blurb: "For anyone thinking of turning up, including if you're not religious.",
  },
  {
    key: "planning",
    title: "Planning One",
    blurb: "Timelines, teams, budgets and church partnership.",
  },
  {
    key: "practical",
    title: "Practical Logistics",
    blurb: "Permits, insurance, volunteers, safety and follow-up.",
  },
  {
    key: "faith",
    title: "Faith Questions",
    blurb: "The Gospel itself, and questions people bring to a festival.",
  },
];

export const ANSWERS: Answer[] = [
  /* ── Basics ─────────────────────────────────────────────── */
  {
    id: "what-is-a-jesus-festival",
    q: "What is a Jesus Festival?",
    topic: "basics",
    short:
      "A Jesus Festival is a free, public, outdoor Gospel event that brings churches across a city together for worship, testimonies, clear Gospel preaching, prayer ministry and often baptisms. It is evangelistic rather than internal (designed for people who don't attend church) and aims to leave ongoing outreach behind in the city.",
    detail: [
      "The format is deliberately simple: live worship led by musicians from several local churches, real people telling how their lives changed, a clear and unhurried Gospel message, and trained volunteers ready to pray with anyone who responds.",
      "What separates it from a concert or a conference is the goal. The event is a spark, not the point. Every festival is planned backwards from the question <em>what will still be running here in six months?</em>",
    ],
    links: [
      { label: "What actually happens at one", href: "/blog/what-actually-happens-at-a-jesus-festival" },
      { label: "The festival", href: "/#festival" },
    ],
  },
  {
    id: "who-can-start-one",
    q: "Who can start a Jesus Festival?",
    topic: "basics",
    short:
      "Anyone God is calling to it. You do not need to be a pastor, run a large ministry, or have a budget. Most festivals begin with one person praying, a small core team of three to six committed believers, and local church partnership built one conversation at a time.",
    detail: [
      "The first Jesus Festival in Hamilton, Ontario started exactly that way: no platform, no guarantee it would work, and a lot of unanswered questions.",
      "The full 13-step playbook is free and public precisely so that no one has to be credentialed to use it.",
    ],
    links: [{ label: "Open the free playbook", href: "/start-a-jesus-festival/playbook" }],
  },
  {
    id: "denomination",
    q: "Is the Jesus Festival Movement tied to one denomination?",
    topic: "basics",
    short:
      "No. Jesus Festivals are intentionally interdenominational. Churches partner around the essentials (Jesus Christ crucified and risen, salvation by grace through faith, the authority of Scripture, and the Great Commission) while differing convictions on secondary matters are respected rather than flattened.",
    detail: [
      "In practice we work in three tiers: essentials we agree on, convictions we differ on and don't make the price of admission, and preferences we let go of on purpose.",
      "Most unity dies over preferences (whose sound system, whose logo, who prays first) rather than over doctrine.",
    ],
    links: [
      { label: "Why city-wide unity is worth it", href: "/blog/why-city-wide-church-unity-is-worth-it" },
    ],
  },

  /* ── Planning ───────────────────────────────────────────── */
  {
    id: "how-to-start",
    q: "How do you start a Christian festival in your city?",
    topic: "planning",
    short:
      "Work through four phases: Foundation (pray, gather a core team, clarify the vision), Preparation (build church unity, secure a location, plan the structure, sort permits), the Festival itself (train evangelism volunteers, promote, host), and the Movement (follow up, plant ongoing outreach, help other cities do the same).",
    detail: [
      "That is the shape of our free 13-step playbook. Each step carries a realistic timeline, a practical checklist, and the specific mistake most teams make at that stage.",
      "The order matters more than people expect. Church unity takes far longer than logistics, so it belongs early: everything downstream leans on it.",
    ],
    links: [{ label: "The 13-step playbook", href: "/start-a-jesus-festival/playbook" }],
  },
  {
    id: "how-far-in-advance",
    q: "How far in advance should you plan an evangelistic event?",
    topic: "planning",
    short:
      "Plan roughly nine to twelve months ahead for a first city-wide festival. Prayer and core team formation start at 9–12 months, church partnership conversations at 5–8 months, venue at 4–6 months, permits and logistics at 2–4 months, and promotion in the final 6–8 weeks.",
    detail: [
      "Teams that compress this usually do so at the cost of church unity, which is the slowest and least compressible part.",
      "A smaller neighbourhood-scale outreach can absolutely be done in three or four months. The timeline scales with how many other organisations you need to bring with you.",
    ],
    links: [{ label: "Timelines for every step", href: "/start-a-jesus-festival/playbook" }],
  },
  {
    id: "cost",
    q: "How much does it cost to run an outdoor Gospel event?",
    topic: "planning",
    short:
      "Costs vary enormously by scale and country, but the recurring line items are consistent: venue or park fees, municipal permits, public liability insurance, stage and sound hire, power, portable washrooms, first aid, printing and promotion. Many costs can be reduced through donated equipment and church partnership.",
    detail: [
      "We deliberately don't publish a single figure, because quoting a Canadian park-permit price to someone in Lagos or Manila would be actively misleading.",
      "The honest guidance: get three quotes for sound and stage, ask your municipality for the actual permit schedule rather than guessing, and never skip insurance to save money. In many cities, Kingdom-minded business owners are the reason free public Gospel events are financially possible at all.",
    ],
    links: [
      { label: "Budget and logistics: step 7", href: "/start-a-jesus-festival/playbook" },
      { label: "Kingdom work outside of Sunday", href: "/blog/kingdom-work-outside-of-sunday" },
    ],
  },

  /* ── Practical ──────────────────────────────────────────── */
  {
    id: "permits",
    q: "Do you need a permit for an outdoor church event?",
    topic: "practical",
    short:
      "In most cities, yes. Public parks and streets typically require an event permit, and amplified sound, temporary structures, food service and road closures often need separate approvals. Requirements differ by municipality, so contact your local council directly rather than assuming, and apply earlier than you think you need to.",
    detail: [
      "Ask specifically about noise bylaws and amplification limits. In our experience that is the single most common late surprise, and it can quietly reshape your whole run sheet.",
      "You will usually also be asked for proof of public liability insurance, a site plan, and an emergency or crowd-safety plan. Preparing those in advance makes the application dramatically smoother.",
    ],
    links: [{ label: "Permits and logistics: step 7", href: "/start-a-jesus-festival/playbook" }],
  },
  {
    id: "volunteers",
    q: "How do you train volunteers to share the Gospel?",
    topic: "practical",
    short:
      "Train for conversations, not scripts. Teach volunteers to ask genuine questions and listen, to tell their own three-minute story clearly, to answer the question actually asked, and to make small warm invitations. Practise in pairs beforehand, and never send anyone into a conversation alone on the day.",
    detail: [
      "Most first-time volunteers have never shared their faith out loud before, and they consistently report the training changed them as much as anyone they later spoke to.",
      "Start people where the fear is lowest: praying for the people they already know. Mapping your own relational world is a far gentler on-ramp than approaching strangers.",
    ],
    links: [
      { label: "Sharing the Gospel with someone you know", href: "/blog/share-the-gospel-with-someone-you-already-know" },
      { label: "Mobilizing evangelism: step 8", href: "/start-a-jesus-festival/playbook" },
      { label: "Recruiting and training volunteers", href: "/blog/how-to-recruit-and-train-volunteers-for-an-outreach-event" },
      { label: "Run an evangelism training night", href: "/blog/how-to-run-an-evangelism-training-night" },
    ],
  },
  {
    id: "follow-up",
    q: "What should you do after an evangelistic event?",
    topic: "practical",
    short:
      "Contact everyone who responded within 72 hours, personally rather than by newsletter. Record testimonies and decisions while they're fresh, hand people warmly to a named person at a local church rather than a list of websites, then launch a regular ongoing outreach within about six weeks so the momentum has somewhere to go.",
    detail: [
      "Assign one specific person to own follow-up <em>before</em> the event, and free them from day-of responsibilities so they aren't exhausted on Monday. If follow-up belongs to 'the team', it belongs to nobody.",
      "This is the step most events skip, and it is the one that decides whether you held an event or started a movement.",
    ],
    links: [
      { label: "What happens after the festival", href: "/blog/what-happens-after-the-festival" },
    ],
  },
  {
    id: "church-unity",
    q: "How do you get churches in a city to work together?",
    topic: "practical",
    short:
      "Go in person rather than emailing, ask what each church is already doing and offer to serve that, be explicit that you are not recruiting their people, and give partners real ownership rather than a logo on a poster. Start these conversations first, because unity takes longer than logistics.",
    detail: [
      "Expect some no's, including a few that sting. Bless them, keep the door open, and don't make it public. The pastor who declines this year has watched how you handled it by the time you ask again.",
      "The relationships built while planning tend to outlast the event itself, which is the quiet compounding return on all the awkward coffees.",
    ],
    links: [
      { label: "Why city-wide unity is worth it", href: "/blog/why-city-wide-church-unity-is-worth-it" },
    ],
  },

  /* ── Faith ──────────────────────────────────────────────── */
  {
    id: "what-is-evangelism",
    q: "What is evangelism?",
    topic: "faith",
    short:
      "Evangelism is sharing the good news of Jesus (that God loves us, that Jesus died for our sins and rose again, and that anyone who turns from sin and trusts Him as Lord is forgiven and made new) and inviting people to respond. It isn't arguing or pressuring. Every Christian is called to it, and it usually starts with people you already know.",
    detail: [
      "The word comes from the Greek <em>euangelion</em>, meaning good news. Evangelism is the doorway; discipleship (helping people follow Jesus day by day) is the house, and the Great Commission includes both.",
    ],
    links: [
      { label: "What is evangelism? The full guide", href: "/blog/what-is-evangelism" },
      { label: "How to lead someone to Christ", href: "/blog/how-to-lead-someone-to-christ" },
    ],
  },
  {
    id: "what-is-revival",
    q: "What is revival?",
    topic: "faith",
    short:
      "Revival is a season when God renews the spiritual life of His people by His Spirit (deep repentance, fresh love for Jesus and Scripture, earnest prayer and holy living), which often overflows into many unbelievers coming to faith. It can't be manufactured by events or hype; Scripture's pattern is that it begins with God's people humbling themselves and praying.",
    detail: [
      "History's best-known revivals (the First Great Awakening, the Welsh Revival of 1904–05, Azusa Street in 1906, the Hebrides in 1949–52) were preceded by prayer, marked by repentance, and spilled out into evangelism.",
    ],
    links: [
      { label: "What is revival? The full guide", href: "/blog/what-is-revival" },
      { label: "How to pray for your city", href: "/blog/how-to-pray-for-your-city" },
    ],
  },
  {
    id: "great-commission",
    q: "What is the Great Commission?",
    topic: "faith",
    short:
      "The Great Commission is Jesus' instruction to His followers in Matthew 28:18–20 to go and make disciples of all nations, baptizing them and teaching them to obey everything He commanded. It is given to the whole Church rather than to a professional class, and it is the mandate behind evangelistic work like Jesus Festivals.",
    detail: [
      "Roughly 2.3 billion people today still have essentially no access to the Gospel: not that they have heard and declined, but that they have no realistic way of hearing at all.",
      "We hold that number as a frontier rather than a fear. There are around 2.6 billion Christians alive; the labour force is not small, it is largely dormant.",
    ],
    links: [
      { label: "2.3 billion, and your street", href: "/blog/great-commission-in-numbers" },
      { label: "See the global map", href: "/#map" },
    ],
  },
  {
    id: "how-to-become-a-christian",
    q: "How do I become a Christian?",
    topic: "faith",
    short:
      "Turn from sin, believe that Jesus Christ died for you and rose again, and confess Him as Lord. You can do this in prayer wherever you are. No building, ritual or qualification is required. Then tell another believer, find a local church, read the Gospel of John, and ask about baptism.",
    detail: [
      "A prayer as simple as this is enough: <em>&ldquo;Jesus, I believe You died for me and rose again. Forgive my sins. I turn to You. Be my Lord and Savior. Fill me with Your Spirit. Amen.&rdquo;</em>",
      "Salvation is a gift received by faith, not a reward for cleaning yourself up first. If you prayed that and meant it, you are not on probation. You are family.",
    ],
    links: [
      { label: "The Gospel, explained simply", href: "/know-jesus" },
      { label: "What is the Gospel?", href: "/blog/what-is-the-gospel" },
      { label: "Your first 30 days as a Christian", href: "/blog/i-just-became-a-christian-what-now" },
      { label: "How to pray: a guide for beginners", href: "/blog/how-to-pray-a-simple-guide-for-beginners" },
    ],
  },
  {
    id: "is-evangelism-effective",
    q: "Does public evangelism still work?",
    topic: "faith",
    short:
      "Public proclamation works best when it is paired with relationship. Most people come to faith through someone they already know, so the festivals that bear lasting fruit are the ones where believers personally invite friends, family and neighbours, and where trained volunteers follow up afterwards rather than leaving people alone.",
    detail: [
      "A public event on its own tends to produce a spike. A public event surrounded by praying, inviting, following-up believers tends to produce a movement.",
      "That is why we put evangelism training before promotion in the playbook, and follow-up before celebration.",
    ],
    links: [
      { label: "Start with the people you know", href: "/blog/share-the-gospel-with-someone-you-already-know" },
    ],
  },
  /* ── Attending ──────────────────────────────────────────── */
  {
    id: "do-i-have-to-be-a-christian",
    q: "Do I have to be a Christian to come?",
    topic: "attending",
    short:
      "No. Jesus Festivals are free, public and open to everyone, including people who don't believe, aren't sure, or have never been to a church. You can stand at the back with your arms folded, listen, and leave whenever you like. Nothing is asked of you.",
    detail: [
      "A good number of the people who now serve on our teams came the first time out of curiosity, scepticism, or because a friend dragged them along.",
      "There is no sign-up, no collection, and nobody will single you out.",
    ],
    links: [
      { label: "What actually happens at one", href: "/blog/what-actually-happens-at-a-jesus-festival" },
    ],
  },
  {
    id: "bring-children",
    q: "Can I bring my children to a Jesus Festival?",
    topic: "attending",
    short:
      "Yes, festivals are planned to be family-friendly, with elements running alongside the main programme so parents can actually stay and listen. They're outdoor events, so bring water, sun protection and something to sit on, and check the specific festival page for that venue's facilities.",
    detail: [
      "Because it's outdoors and public, children stay your responsibility throughout. There's no drop-off childcare.",
      "Practical details like washrooms, parking and accessibility vary by venue, so the page for each individual festival is the place to check.",
    ],
    links: [{ label: "Jesus Festival Akuse: details", href: "/akuse" }],
  },
  {
    id: "will-i-be-pressured",
    q: "Will I be pressured into anything?",
    topic: "attending",
    short:
      "No. There is no collection, no sign-up sheet, and no pressure to sing, raise a hand or come forward. If there's an invitation to respond, taking it is entirely your choice, and choosing not to is completely fine. You can leave at any point without anyone stopping you.",
    detail: [
      "We take this seriously, because good news that has to be forced on someone isn't being treated as good news.",
      "If you do want to talk or be prayed for, there are trained people ready, but you have to come to them.",
    ],
  },
  {
    id: "cant-attend-in-person",
    q: "What if I can't be there in person?",
    topic: "attending",
    short:
      "Most festivals are streamed live so you can watch from anywhere. Each festival's page lists the platforms and the start times converted into several time zones. You can also read the Gospel message and pray at any time without waiting for an event.",
    detail: [
      "If distance or health keeps you away, the invitation is exactly the same. You don't need to be in a field to meet Jesus.",
    ],
    links: [
      { label: "Jesus Festival Akuse: stream & details", href: "/akuse" },
      { label: "The Gospel, explained simply", href: "/know-jesus" },
    ],
  },

  /* ── More practical ─────────────────────────────────────── */
  {
    id: "insurance",
    q: "Do you need insurance for a church event?",
    topic: "practical",
    short:
      "Yes, public liability insurance is essential for any public gathering, and most municipalities require proof of it before granting a permit. Check whether your church's existing policy covers off-site events; many don't, and a separate event policy is needed. Never skip this to save money.",
    detail: [
      "Ask your insurer specifically about amplified sound, temporary structures, water baptisms and volunteer stewards, since those are the items commonly excluded.",
      "Get the certificate in writing well before the permit deadline. It is frequently the document that holds an application up.",
    ],
    links: [{ label: "Permits and logistics: step 7", href: "/start-a-jesus-festival/playbook" }],
  },
  {
    id: "how-many-volunteers",
    q: "How many volunteers do you need for an outreach event?",
    topic: "practical",
    short:
      "It depends on scale, but plan roles rather than headcount: setup and teardown, welcome, sound and stage, prayer ministry, evangelism conversations, kids' activities, first aid, stewarding, parking, and follow-up. Assign a named lead to each, and recruit to fill the roles you've actually defined.",
    detail: [
      "Teams that recruit a vague number of \"helpers\" end up with people standing around while critical roles go uncovered.",
      "Roster in shifts so nobody serves for eight hours straight, and brief everyone before doors open.",
    ],
    links: [
      { label: "Mobilizing evangelism: step 8", href: "/start-a-jesus-festival/playbook" },
      { label: "Every role, explained", href: "/blog/how-to-recruit-and-train-volunteers-for-an-outreach-event" },
    ],
  },
  {
    id: "rain-plan",
    q: "What do you do if it rains on the day?",
    topic: "practical",
    short:
      "Decide your rain plan before you book anything, and write down who makes the call and by when. Options include a covered stage and marquees, a partner church building on standby, or a pre-announced backup date. Electrical safety around sound and power is the non-negotiable part.",
    detail: [
      "Communicate the decision through the same channels you promoted on, and tell your volunteers before you tell the public.",
      "Most outdoor events proceed in light rain. It's wind and lightning that stop them, so agree those thresholds with your sound supplier in advance.",
    ],
  },
  {
    id: "promote-with-no-budget",
    q: "How do you promote an event with little or no budget?",
    topic: "practical",
    short:
      "Personal invitation beats paid advertising for this kind of event. Equip partner churches with ready-made graphics and bulletin text, go door to door in the actual neighbourhood, share testimonies and short video on social media, and hold public prayer gatherings in the lead-up that people can join.",
    detail: [
      "Write your invitations for someone who has never been to a church rather than for people already inside one. Plain language, a clear time and place, and an explicit \"everyone is welcome\".",
      "Local radio, community noticeboards and shop windows are often free and still remarkably effective.",
    ],
    links: [
      { label: "Promotion: step 9", href: "/start-a-jesus-festival/playbook" },
      { label: "Sharing your faith on social media", href: "/blog/how-to-share-your-faith-on-social-media" },
    ],
  },

  /* ── More faith ─────────────────────────────────────────── */
  {
    id: "isnt-this-pushy",
    q: "Isn't public evangelism just pushy?",
    topic: "faith",
    short:
      "It can be, and when it is, it's wrong. The distinction is between announcing something publicly and coercing someone privately. A festival makes an open invitation in a public space that people are free to walk past, listen to, or ignore, with no pressure, no collection, and no one singled out.",
    detail: [
      "Christians have a genuinely good reason to speak: we believe the news is true and that it matters. What we don't have is a licence to manipulate, shame or corner anyone.",
      "If you've experienced pushy evangelism, we're sorry. That isn't what this is meant to be, and where we've got it wrong we'd want to know.",
    ],
  },
  {
    id: "afraid-to-share-faith",
    q: "I'm afraid to share my faith. Where do I start?",
    topic: "faith",
    short:
      "Start with prayer rather than conversation. Write down the people already around you, pick three, and pray for them daily by name for a month before saying anything evangelistic. When a conversation does open, be interested in them, answer the question actually asked, and make small invitations rather than large ones.",
    detail: [
      "Nearly every volunteer we've trained felt exactly the same before their first outreach, and most say the experience changed them as much as anyone they spoke to.",
      "You are not required to win an argument. You are only telling someone what happened to you and why it matters.",
    ],
    links: [
      { label: "Sharing the Gospel with someone you know", href: "/blog/share-the-gospel-with-someone-you-already-know" },
      { label: "How to lead someone to Christ", href: "/blog/how-to-lead-someone-to-christ" },
      { label: "Street evangelism for beginners", href: "/blog/street-evangelism-beginners-guide" },
      { label: "Evangelism for introverts", href: "/blog/evangelism-for-introverts" },
    ],
  },
  {
    id: "what-is-baptism",
    q: "What is baptism, and do I need to be baptized?",
    topic: "faith",
    short:
      "Baptism is being immersed in water as a public declaration that you have died to your old life and been raised to new life in Jesus. It doesn't save you (faith in Christ does), but Jesus commanded it of His followers, and it's the normal first step of obedience after believing.",
    detail: [
      "Festivals sometimes include baptisms on the day where a venue allows it. If not, any local church will gladly help you.",
      "You don't need to have your life sorted out first. Baptism marks a beginning, not a graduation.",
    ],
    links: [
      { label: "How to follow Jesus", href: "/know-jesus" },
      { label: "Baptized in a City Park", href: "https://www.jesusfestival.ca/news/baptized-in-a-city-park" },
      { label: "What is baptism? The full guide", href: "/blog/what-is-baptism" },
    ],
  },
  {
    id: "baptisms-at-a-festival",
    q: "How do you do baptisms at an outdoor festival?",
    topic: "planning",
    short:
      "Plan them months ahead: agree with partner churches on who baptizes and how, get written permission from the venue for the tank, water source and drainage, and tell your insurer. On the day, a counsellor talks with every candidate first, anyone under 18 needs a parent or guardian's consent, two people are in the water for every baptism, and a first-aider stays at the tank.",
    detail: [
      "Have dark T-shirts, plenty of towels and a private changing tent ready, keep electrics away from the water (any pump or heater on a GFCI-protected circuit), and take a follow-up card from every person so a local church can contact them within 48 hours.",
      "Requirements for water use, drainage and insurance vary by city and country; your own municipality and insurer are the final word.",
    ],
    links: [
      { label: "The full baptism guide", href: "/blog/how-to-plan-baptisms-at-an-outdoor-festival" },
      { label: "Following up with new believers", href: "/blog/how-to-follow-up-with-a-new-believer" },
    ],
  },
  {
    id: "altar-call-at-a-festival",
    q: "How do you give an altar call at an outdoor festival?",
    topic: "planning",
    short:
      "Preach the Gospel clearly first, then invite people plainly and without pressure, telling them exactly what will happen if they come forward. Have a trained response team from your partner churches waiting at the front or a signed prayer tent: in pairs, wearing lanyards, never alone with a child. They listen, explain the Gospel simply, pray with each person, offer an optional connect card, and a local church follows up within 48 hours.",
    detail: [
      "Name more than one response (giving your life to Jesus, coming back to Him, prayer for healing, or asking about baptism) and give people time to come. No tricks such as asking for raised hands with every head bowed and then asking those people to stand.",
      "When praying for healing, ask before touching anyone, make no promises God hasn't made, and never tell anyone to stop medication or medical care.",
    ],
    links: [
      { label: "The full altar call guide", href: "/blog/how-to-give-an-altar-call-at-an-outdoor-event" },
      { label: "Printable response team card", href: "/resources/response-team" },
      { label: "Following up with new believers", href: "/blog/how-to-follow-up-with-a-new-believer" },
    ],
  },
  {
    id: "follow-up-new-believer",
    q: "How do you follow up with someone who just gave their life to Jesus?",
    topic: "practical",
    short:
      "Make contact within 48 hours, as a person rather than an organisation. Ask how they are, answer their actual questions, help them read a first Gospel for themselves, and introduce them face-to-face to one healthy local church. One real relationship beats any automated sequence.",
    detail: [
      "The window matters. Someone who responded on Saturday and has heard nothing by Wednesday has usually concluded, quietly, that it did not mean much to anyone. A short message the next morning changes that.",
      "Introduce, don't refer. \"Here's a church you could try\" mostly fails. \"I'll meet you at the door on Sunday and sit with you\" mostly works, because the barrier was never information, it was walking into a room alone.",
      "Expect the questions to be practical, not theological: what do I do about my friends, my habits, my family, my Sunday mornings. Answer those honestly, including when the answer is that you're still working it out too.",
      "Track it, or you will lose people to good intentions. A shared list of names, who is following up, and what happened is not bureaucracy. It is the difference between a number reported and a person discipled.",
    ],
    links: [
      { label: "The first 48 hours: the full guide", href: "/blog/how-to-follow-up-with-a-new-believer" },
      { label: "Kingdom Base: free follow-up tool", href: "https://KingdomBase.App" },
      { label: "The Gospel, explained simply", href: "/know-jesus" },
      { label: "What is discipleship?", href: "/blog/what-is-discipleship" },
      { label: "How to read the Bible for the first time", href: "/blog/how-to-read-the-bible-for-the-first-time" },
      { label: "Start a small group Bible study", href: "/blog/how-to-start-a-small-group-bible-study" },
    ],
  },
  {
    // Time-sensitive: update when JesusFestival.ca/2027 announces dates
    // (see NEXT_ANNOUNCEMENT in lib/events.ts).
    id: "jesus-festival-2027",
    q: "When is Jesus Festival 2027?",
    topic: "attending",
    short:
      "Dates for Jesus Festival Hamilton 2027 have not been announced yet. The most recent festival ran September 4–5, 2026 at Gage Park in Hamilton, Ontario. The official place to get the 2027 dates first is JesusFestival.ca/2027.",
    detail: [
      "Every Jesus Festival is free and open to everyone. While you wait, you can pray, serve, or <a href=\"/start-a-jesus-festival\">start one in your own city</a>. Every festival so far began with a handful of local believers praying.",
    ],
    links: [
      { label: "Jesus Festival 2027 updates", href: "https://www.jesusfestival.ca/2027" },
      { label: "What happened in 2026", href: "/answers#jesus-festival-hamilton-2026-results" },
      { label: "All Jesus Festivals", href: "/festivals" },
    ],
  },
  {
    id: "jesus-festival-hamilton-2026-results",
    q: "What happened at Jesus Festival Hamilton 2026?",
    topic: "basics",
    short:
      "Jesus Festival Hamilton 2026 ran September 4–5, 2026 at Gage Park with a record turnout. Early reports published by JesusFestival.ca count 70+ people giving their lives to Jesus, 50+ baptisms in the park, 3,000+ free hot dogs and drinks served, many reported healings and deliverances, and altar calls on both nights.",
    detail: [
      "The same year saw the first <a href=\"https://JesusFestivalNiagara.com\">Jesus Festival Niagara</a>, where the City of Niagara Falls lit the Falls yellow in recognition of the festival, and <a href=\"/akuse\">the Jesus Festival in Akuse, Ghana</a>.",
      "The figures are early reports from the organisers, not an audited count. Dates for 2027 have not been announced; <a href=\"https://www.jesusfestival.ca\">JesusFestival.ca</a> is the official source for Hamilton.",
    ],
    links: [
      { label: "The Harvest Is Real", href: "/blog/the-harvest-is-real-kingdom-impact" },
      { label: "Hamilton recap on JesusFestival.ca", href: "https://www.jesusfestival.ca/news/thank-you-hamilton-jesus-festival-2026" },
    ],
  },
  {
    id: "support-the-work",
    q: "How can I support the work of Jesus Festival Movement?",
    topic: "basics",
    short:
      "Pray first: for boldness, for the people being reached, and for the outreach groups being raised up. If the Lord prompts you, give: Daniel and Katie Ziedins, who lead the work, are supported through e3 Canada's own secure giving page. And go yourself: learn to share your faith and start where you live.",
    detail: [
      "Daniel and Katie began weekly street evangelism in Hamilton in 2014 and now serve with e3 Canada and I Am Second, equipping believers to evangelize and helping establish multiplying churches.",
      "Their own updates and the full story of the ministry are at KD-Ziedins.com.",
    ],
    links: [
      { label: "The invitation to partner", href: "/blog/plunder-hell-populate-heaven" },
      { label: "The fruit so far", href: "/blog/the-harvest-is-real-kingdom-impact" },
      { label: "Give through e3 Canada", href: "https://e3ministry.ca/staff/katie-daniel-ziedins" },
      { label: "KD-Ziedins.com", href: "https://www.kd-ziedins.com" },
    ],
  },
  {
    id: "church-outreach-ideas",
    q: "What are good outreach ideas for a church?",
    topic: "planning",
    short:
      "The outreach that reaches people is repeatable, relational and has a clear next step. Start with things anyone can do this week (prayer walking, praying by name for the people you already know, learning to share your story), then build something weekly as a small team, and gather across churches once a year. Plan follow-up before any of it.",
    detail: [
      "Weekly street outreach with practical care, testimony nights people can bring friends to, and serving alongside ministries already working in your city all tend to out-reach one-off events.",
      "Whatever you choose, decide in advance who follows up with anyone who responds, and how quickly.",
    ],
    links: [
      { label: "Eleven outreach ideas, by effort", href: "/blog/church-outreach-ideas" },
      { label: "How to prayer walk your city", href: "/resources/prayer-walk" },
      { label: "Christmas outreach ideas", href: "/blog/christmas-outreach-ideas-for-churches" },
      { label: "Run an evangelism training night", href: "/blog/how-to-run-an-evangelism-training-night" },
    ],
  },
  {
    id: "small-church-host",
    q: "Can a small church host a Jesus Festival?",
    topic: "planning",
    short:
      "Yes. Festivals are built around unity rather than capacity, so a church of thirty that partners with four others is in a far stronger position than a church of three hundred going alone. Start with the size of gathering your combined volunteers can genuinely serve well.",
    detail: [
      "The first Jesus Festival did not begin with a large church or a budget. It began with people who were willing to ask others to join them.",
      "A small church actually has two advantages: nobody assumes you are trying to build your own crowd, and you have to partner, which is the healthiest possible starting posture.",
      "Scale honestly. A well-run gathering of eighty people where every visitor is welcomed and followed up does more Kingdom good than a half-empty park and an exhausted team.",
    ],
    links: [
      { label: "How to get churches working together", href: "/answers#church-unity" },
      { label: "The full 13-step playbook", href: "/start-a-jesus-festival/playbook" },
    ],
  },
  {
    id: "music-licensing",
    q: "Do you need a music licence for a worship event?",
    topic: "practical",
    short:
      "Usually yes, and it is easy to miss. Most churches hold a licence that covers their own premises only. An outdoor or public venue typically needs separate event coverage for performing copyrighted songs, and streaming the event needs its own permission again. Check before you publish a set list.",
    detail: [
      "The three permissions people confuse: performing songs live, reproducing lyrics on a screen, and streaming or recording them. They are not the same licence, and a streamed festival needs all three.",
      "Requirements differ by country and by venue, so confirm with your own licensing body and with the venue itself rather than assuming your church's existing cover travels.",
      "Public-domain hymns and originals written by your own team sidestep the issue entirely, which is worth knowing if a licence cannot be arranged in time.",
    ],
    links: [
      { label: "Permits and permissions", href: "/answers#permits" },
      { label: "The full 13-step playbook", href: "/start-a-jesus-festival/playbook" },
    ],
  },
  {
    id: "handling-opposition",
    q: "What do you do if someone tries to disrupt the event?",
    topic: "practical",
    short:
      "Decide in advance who handles it, and make sure that person is calm rather than senior. Most disruption ends when someone listens instead of arguing. Never let it happen from the stage, never surround the person, and involve venue security or police only when there is a genuine safety concern.",
    detail: [
      "Brief the team beforehand: nobody engages except the named person. A crowd of volunteers converging on one heckler creates the confrontation the event did not want and hands them the moral high ground.",
      "Take them sideways, not out. Walking beside someone to the edge of the gathering and asking what has upset them de-escalates far more reliably than asking them to leave.",
      "Some opposition is real grief about the Church, often earned. Hearing it is not a distraction from the day; occasionally it is the most Christlike thing that happens all afternoon.",
      "Have your safety plan and venue contact written down, and know the line at which you stop handling it yourself. Public events are still your duty of care.",
    ],
    links: [
      { label: "Do you need insurance?", href: "/answers#insurance" },
      { label: "Isn't public evangelism just pushy?", href: "/answers#isnt-this-pushy" },
      { label: "Preaching outdoors with grace", href: "/blog/how-to-preach-the-gospel-outdoors" },
    ],
  },
  {
    id: "funding-a-festival",
    q: "How do you fund a Jesus Festival, and should you take an offering?",
    topic: "planning",
    short:
      "Most festivals are funded by partner churches sharing the cost, plus local businesses and individuals who want to give. Keep the event itself free with no offering taken. The moment a stranger suspects the invitation has a price, the Gospel gets heard as a pitch instead of a gift.",
    detail: [
      "Split the budget across partnering churches early, in writing. Money is the single most common thing that quietly damages unity between congregations afterwards.",
      "Give people a way to give that a visitor never sees: a link, a giving page, a conversation with people already committed. Generosity is not the problem; a bucket passed in front of someone hearing about Jesus for the first time is.",
      "Businesses in your city will often cover a specific line item (the sound system, the water, the printing) when they will not write a general cheque. Ask for the thing, not the amount.",
      "Publish what you spent to the churches who gave. Nothing builds the confidence to do it again like an honest number.",
    ],
    links: [
      { label: "How much does it cost?", href: "/answers#cost" },
      { label: "Getting churches working together", href: "/answers#church-unity" },
      { label: "Lions Den Alliance: Kingdom businesses", href: "https://LionsDenAlliance.com" },
    ],
  },
  {
    id: "best-time-of-year",
    q: "What time of year is best for an outdoor Gospel event?",
    topic: "planning",
    short:
      "Pick the season with the most reliable weather and the fewest competing local events, then work backwards at least six to nine months. In most temperate climates that means late spring to early autumn; near the tropics, avoid the heaviest rains. Local knowledge beats any general rule.",
    detail: [
      "Check the city's own calendar before you fix a date. Clashing with a major sports fixture, a civic festival or a public holiday weekend can quietly halve your attendance and your volunteer pool at the same time.",
      "Daylight is a real constraint for evening sessions, and it is the thing teams forget when they pick a date in the dark of winter.",
      "Weekends carry more people, but a two-day festival that includes a weekday evening can reach a completely different crowd: shift workers, students, people who are never free on Saturdays.",
    ],
    links: [
      { label: "How far in advance should you plan?", href: "/answers#how-far-in-advance" },
      { label: "What if it rains?", href: "/answers#rain-plan" },
    ],
  },
  {
    id: "measuring-success",
    q: "How do you know if an evangelistic event actually worked?",
    topic: "practical",
    short:
      "Count what you can honestly count: people who came, people who asked to be contacted, people who were connected to a church, people still walking with Jesus six months later. The last number is the only one that really matters, and it is the one almost nobody goes back to measure.",
    detail: [
      "Attendance is the easiest number and the least meaningful. Response cards are better. Actual church connections made in the following month are better still.",
      "Set the six-month review before the event, and put it in someone's calendar. A team that has already agreed to look honestly at the fruit plans a very different follow-up process.",
      "Resist inflating figures, even gently. Reported numbers travel, get repeated, and eventually someone builds a plan on them. An honest small number is worth more to the next city than an impressive vague one.",
      "Some fruit is genuinely uncountable: a reconciled family, a believer who found their courage, a church that will now work with the church down the road. Note those too, or your review will undervalue the day.",
    ],
    links: [
      { label: "What happens after the festival", href: "/blog/what-happens-after-the-festival" },
      { label: "What should you do after an event?", href: "/answers#follow-up" },
    ],
  },
  {
    id: "how-to-share-your-testimony",
    q: "How do I share my testimony?",
    topic: "faith",
    short:
      "Tell it in three parts in about three minutes: what your life was like before, how Jesus became real to you, and what is genuinely different now. Use plain words rather than church language, be honest about what is still hard, ask permission first, and finish by asking about their story.",
    detail: [
      "If you grew up in church and think you have no dramatic before, you still have a testimony: the point where faith became your own. A story about being kept is as real as one about being rescued.",
      "Write it out once, cut it in half, then say it aloud to one believer and ask them to stop you whenever they lose interest. That single conversation improves it more than any amount of rewriting.",
    ],
    links: [
      { label: "The full three-minute guide", href: "/blog/how-to-share-your-testimony" },
      { label: "I Am Reborn: real testimonies", href: "https://IAmReborn.net" },
    ],
  },
  {
    id: "what-if-nobody-responds",
    q: "What if we do all this and nobody responds?",
    topic: "faith",
    short:
      "Then you have still obeyed, and the Gospel has still been preached in your city, which is the part you were actually asked to do. Response is not the measure of faithfulness. Seed goes into ground you cannot see into, and some of it comes up years after the people who sowed it have stopped watching.",
    detail: [
      "Plenty of faithful gatherings have had quiet altar calls and loud fruit a decade later. You are rarely in a position to judge your own harvest on the day.",
      "There is also a real, unglamorous benefit that shows up immediately: churches that had never spoken now know each other, and believers who had never said anything out loud have now done it once.",
      "If it genuinely did not work, review it honestly and go again wiser. The alternative (never gathering the city because it might be disappointing) is not the safer option it feels like.",
      "Paul planted, Apollos watered, God gave the growth. Two of those three jobs are yours, and neither of them is growth.",
    ],
    links: [
      { label: "Why city-wide unity is worth it", href: "/blog/why-city-wide-church-unity-is-worth-it" },
      { label: "I'm afraid to share my faith", href: "/answers#afraid-to-share-faith" },
      { label: "How to give an altar call", href: "/blog/how-to-give-an-altar-call-at-an-outdoor-event" },
    ],
  },
  {
    id: "what-is-the-gospel",
    q: "What is the Gospel?",
    topic: "faith",
    short:
      "The Gospel is the good news that God, who made us and loves us, sent His Son Jesus to rescue us. We have all turned away from God, and sin separates us from Him. Jesus died on the cross in our place and rose again, and anyone who turns from sin and trusts Him as Lord is forgiven and given new, eternal life as a gift.",
    detail: [
      "Paul summarises it as of first importance: &ldquo;that Christ died for our sins in accordance with the Scriptures, that he was buried, that he was raised on the third day&rdquo; (1 Corinthians 15:3–4).",
      "It is good news, not good advice: an announcement of what God has done, not a list of what we must do to earn His approval.",
    ],
    links: [
      { label: "What is the Gospel? The full guide", href: "/blog/what-is-the-gospel" },
      { label: "Know Jesus", href: "/know-jesus" },
    ],
  },
  {
    id: "meaning-of-christmas",
    q: "What is the true meaning of Christmas?",
    topic: "faith",
    short:
      "Christmas celebrates the birth of Jesus Christ. Christians believe God the Son became a human being to save people from their sins and bring them back to God. The Bible calls Him Immanuel, which means God with us. Gifts, lights and gatherings point to that greater gift.",
    detail: [
      "The angels announced it as &ldquo;good news of great joy that will be for all the people&rdquo; (Luke 2:10), first to shepherds on a night shift, not to the powerful.",
      "The four weeks before Christmas, Advent, are a season of preparing for it, and one of the easiest times of year to invite someone to church.",
    ],
    links: [
      { label: "The true meaning of Christmas", href: "/blog/the-true-meaning-of-christmas" },
      { label: "Advent prayer guide for your city", href: "/resources/advent-prayer-guide" },
    ],
  },
  {
    id: "answering-hard-questions",
    q: "How should I answer hard questions about my faith?",
    topic: "faith",
    short:
      "Listen first and ask what is behind the question. Answer honestly, admit what you don't know and offer to find out, and keep pointing to Jesus: His life, death and resurrection. The Bible asks Christians to give a reason for their hope with gentleness and respect (1 Peter 3:15). The goal is to help the person, not win the argument.",
    detail: [
      "Many hard questions, especially about suffering, come from personal pain. Grieve with people before you explain anything.",
      "Your own story of what Jesus has done is something nobody can argue with; have a short version ready.",
    ],
    links: [
      { label: "How to answer hard questions about faith", href: "/blog/how-to-answer-hard-questions-about-faith" },
      { label: "How to share your testimony", href: "/blog/how-to-share-your-testimony" },
    ],
  },
  {
    id: "who-is-jesus",
    q: "Who is Jesus?",
    topic: "faith",
    short:
      "Jesus of Nazareth was a Jewish teacher from first-century Galilee, crucified under the Roman governor Pontius Pilate around AD 30–33. Christians believe He is the Son of God, fully God and fully human, who died for the sins of the world, rose from the dead, and invites everyone to follow Him.",
    detail: [
      "Almost all historians accept that He lived and was crucified; the Roman historian Tacitus and the Jewish historian Josephus both mention Him.",
      "He claimed to forgive sins, accepted worship and said &ldquo;I and the Father are one&rdquo; (John 10:30), claims no ordinary teacher makes.",
    ],
    links: [
      { label: "Who is Jesus? A clear introduction", href: "/blog/who-is-jesus" },
      { label: "Know Jesus", href: "/know-jesus" },
    ],
  },
  {
    id: "why-did-jesus-die",
    q: "Why did Jesus die on the cross?",
    topic: "faith",
    short:
      "Jesus died to rescue people from sin and bring them back to God. The Bible teaches that sin separates us from a holy God and deserves judgement; on the cross Jesus took that judgement in our place, so anyone who trusts Him is forgiven. Christians believe God raised Him from the dead three days later.",
    detail: [
      "&ldquo;Christ also suffered once for sins, the righteous for the unrighteous, that he might bring us to God&rdquo; (1 Peter 3:18).",
      "He chose it: &ldquo;No one takes it from me, but I lay it down of my own accord&rdquo; (John 10:18).",
    ],
    links: [
      { label: "Why did Jesus die? The meaning of the cross", href: "/blog/why-did-jesus-die" },
      { label: "What is the Gospel?", href: "/blog/what-is-the-gospel" },
    ],
  },
  {
    id: "is-god-real",
    q: "Is God real?",
    topic: "faith",
    short:
      "Christians believe God is real because many lines of evidence point the same way: a universe that had a beginning, physical laws suited to life, a moral sense we can't shake, a longing for meaning, and above all the life, death and resurrection of Jesus. None forces belief, but together they make faith reasonable.",
    detail: [
      "God promises that those who seek Him with all their heart will find Him (Jeremiah 29:13).",
      "A good way to find out for yourself is to read the Gospel of John with an open mind and ask God honestly to show you if He is there.",
    ],
    links: [
      { label: "Is God real? Honest reasons people believe", href: "/blog/is-god-real" },
      { label: "21 days in the Gospel of John", href: "/resources/gospel-of-john-reading-plan" },
    ],
  },
  {
    id: "who-is-the-holy-spirit",
    q: "Who is the Holy Spirit?",
    topic: "faith",
    short:
      "The Holy Spirit is God: the third person of the Trinity with the Father and the Son. He is a person, not a force: He gives new birth, lives in every Christian, helps them pray and understand the Bible, makes them more like Jesus, and gives courage to share the Gospel (Acts 1:8).",
    detail: [
      "The Bible describes Him teaching, speaking, praying for believers and being grieved: things only a person does.",
      "His character grown in a Christian is called the fruit of the Spirit: love, joy, peace, patience, kindness, goodness, faithfulness, gentleness and self-control (Galatians 5:22–23).",
    ],
    links: [
      { label: "Who is the Holy Spirit? A simple guide", href: "/blog/who-is-the-holy-spirit" },
    ],
  },
  {
    id: "when-does-advent-start",
    q: "When does Advent start?",
    topic: "faith",
    short:
      "Advent begins on the fourth Sunday before Christmas Day, so its date moves each year, always between November 27 and December 3. In 2026 Advent begins on Sunday, November 29; in 2027 on Sunday, November 28. It runs until Christmas Eve, and many churches mark its four Sundays with hope, peace, joy and love.",
    detail: [
      "Advent comes from the Latin adventus, meaning coming or arrival: it looks back to Jesus' birth and forward to His return.",
      "Our free Advent prayer guide gives one week for each theme, with Scripture, prayers for your city and a simple action.",
    ],
    links: [
      { label: "What is Advent?", href: "/blog/what-is-advent" },
      { label: "How to celebrate Advent as a family", href: "/blog/how-to-celebrate-advent-as-a-family" },
      { label: "Advent prayer guide for your city", href: "/resources/advent-prayer-guide" },
    ],
  },
  {
    id: "christmas-service-first-time",
    q: "What happens at a Christmas Eve church service?",
    topic: "faith",
    short:
      "Most Christmas Eve services last about an hour and include familiar carols, Bible readings of the Christmas story, a short talk about why Jesus came, prayer, and often candles during the final carol. Visitors are especially welcome: wear whatever is comfortable, and you won't be expected to sing, give money or share your details.",
    detail: [
      "Arrive about 15 minutes early (Christmas services fill up) and ask the welcome team anything.",
      "Earlier services are often more family-focused; later ones are usually quieter and candlelit.",
    ],
    links: [
      { label: "Going to church on Christmas Eve for the first time", href: "/blog/going-to-church-on-christmas-eve-for-the-first-time" },
      { label: "The true meaning of Christmas", href: "/blog/the-true-meaning-of-christmas" },
    ],
  },
  {
    id: "christmas-story-bible",
    q: "Where is the Christmas story in the Bible?",
    topic: "faith",
    short:
      "The birth of Jesus is told in Matthew 1–2 and Luke 1–2. Luke tells of the angel's visit to Mary, the birth in Bethlehem and the shepherds (Luke 2:1–20); Matthew tells of Joseph's dream and the wise men (Matthew 1:18–2:12). John 1:1–14 explains its meaning, and Isaiah 9:6 and Micah 5:2 foretold it centuries earlier.",
    detail: [
      "Read it in twelve short passages with the free Christmas story reading plan, finishing on Christmas Eve.",
    ],
    links: [
      { label: "Where is the Christmas story in the Bible?", href: "/blog/where-is-the-christmas-story-in-the-bible" },
      { label: "The Christmas story in 12 days", href: "/resources/christmas-story-reading-plan" },
    ],
  },
  {
    id: "faith-at-christmas-dinner",
    q: "How do I talk about Jesus with family at Christmas?",
    topic: "faith",
    short:
      "Pray for each person beforehand, then let Christmas raise the subject: ask what the season means to them and really listen. Share in a sentence or two what Jesus means to you personally. If someone pushes back, stay warm and curious rather than trying to win, and know when to change the subject. Kindness at the table often speaks loudest.",
    detail: [
      "Simple openers work best: \"What's your favourite Christmas memory?\" or \"What do you think Christmas is really about?\" An invitation to a Christmas Eve service is often the easiest next step.",
    ],
    links: [
      { label: "How to talk about Jesus at Christmas dinner", href: "/blog/how-to-talk-about-jesus-at-christmas-dinner" },
      { label: "How to answer hard questions about faith", href: "/blog/how-to-answer-hard-questions-about-faith" },
    ],
  },
  {
    id: "lonely-at-christmas",
    q: "What can I do if I'm lonely at Christmas?",
    topic: "faith",
    short:
      "You're far from alone in feeling this way. Plan Christmas Day ahead so it has shape, tell one person you'll be on your own, and look for a Christmas service or community meal. Churches welcome everyone. Serving others helps too. If you're in crisis in Canada or the US, call or text 988 any time; in an emergency call 911.",
    detail: [
      "The first Christmas happened among outsiders: a family with no room and shepherds on the night shift. Jesus is called Immanuel, \"God with us\", near to the lonely and the grieving.",
    ],
    links: [
      { label: "Lonely at Christmas? You're not alone", href: "/blog/lonely-at-christmas" },
      { label: "Going to church on Christmas Eve for the first time", href: "/blog/going-to-church-on-christmas-eve-for-the-first-time" },
    ],
  },
  {
    id: "new-year-with-god",
    q: "How do I start the new year with God?",
    topic: "faith",
    short:
      "Start small and start with Jesus. Choose one daily time to read a short Bible passage and pray for ten minutes, join a church and a small group, and pray every day for one or two people who don't yet know Him. When you miss a day, just start again the next. Small, repeated steps last longer than big resolutions.",
    detail: [
      "A good first reading plan is the Gospel of John: one chapter a day for 21 days, with a key verse and one question for each.",
    ],
    links: [
      { label: "How to start the new year with God", href: "/blog/how-to-start-the-new-year-with-god" },
      { label: "21 days in the Gospel of John", href: "/resources/gospel-of-john-reading-plan" },
    ],
  },
  {
    id: "follow-up-christmas-visitors",
    q: "How should a church follow up with Christmas visitors?",
    topic: "practical",
    short:
      "Decide the next step before Christmas. On the night, mention one specific invitation with a date and offer an optional connection card. Within a week, send each guest a short, personal thank-you with that one invitation. In January, give people something easy to come back to, such as a new series, a newcomers' lunch or a course exploring faith, and pray for every guest by name.",
    detail: [
      "Keep it warm and never pushy: one message, one invitation, and no chasing if someone doesn't reply.",
    ],
    links: [
      { label: "How to follow up with Christmas visitors", href: "/blog/how-to-follow-up-with-christmas-visitors" },
      { label: "How to follow up with a new believer", href: "/blog/how-to-follow-up-with-a-new-believer" },
    ],
  },
  {
    id: "felt-something-at-church",
    q: "I felt something at church at Christmas. What should I do next?",
    topic: "faith",
    short:
      "Don't brush it off. Many people sense God's nearness at a Christmas service. Gentle next steps: read the Gospel of John one chapter a day, pray honestly (\"God, if You're real, show me\"), talk to the person who invited you, and go back to that church in January, when many start something new for people exploring faith.",
    detail: [
      "You don't need to have everything figured out to take a next step, and questions and doubts are welcome.",
    ],
    links: [
      { label: "Felt something at church this Christmas?", href: "/blog/felt-something-at-church-this-christmas" },
      { label: "21 days in the Gospel of John", href: "/resources/gospel-of-john-reading-plan" },
    ],
  },
  {
    id: "when-is-easter",
    q: "When is Easter, and when does Lent start?",
    topic: "faith",
    short:
      "Easter Sunday moves each year: it falls on the first Sunday after the first full moon on or after the spring equinox (by the church's calculation), between March 22 and April 25. In 2027, Ash Wednesday is February 10, Palm Sunday is March 21, Good Friday is March 26 and Easter Sunday is March 28. Lent begins on Ash Wednesday, 46 days before Easter.",
    detail: [
      "The 40 days of Lent don't count Sundays, which are treated as small celebrations of the resurrection.",
    ],
    links: [
      { label: "What is Lent?", href: "/blog/what-is-lent" },
      { label: "Holy Week in 8 days", href: "/resources/holy-week-reading-plan" },
    ],
  },
  {
    id: "meaning-of-easter",
    q: "What is Easter really about?",
    topic: "faith",
    short:
      "Easter celebrates Jesus rising from the dead. Christians believe He died on the cross on Good Friday to take the punishment for our sins, and rose again on the third day, defeating death. Because He lives, anyone who turns to Him and trusts Him can be forgiven, know God now and have hope beyond death.",
    detail: [
      "The story is told in all four Gospels: Matthew 26 to 28, Mark 14 to 16, Luke 22 to 24 and John 18 to 21.",
    ],
    links: [
      { label: "What is Easter really about?", href: "/blog/what-is-easter-really-about" },
      { label: "Why did Jesus die?", href: "/blog/why-did-jesus-die" },
    ],
  },
  {
    id: "easter-outreach",
    q: "How can a church reach its city at Easter?",
    topic: "practical",
    short:
      "Pray through Lent for people by name, then equip every member to invite three people personally. Add a family Easter activity, a Good Friday walk or service, practical service to neighbours, a Gospel-clear Easter Sunday service with one simple next step, and follow-up planned before Easter. Doing it together with other churches multiplies the impact.",
    detail: [
      "Start planning by Ash Wednesday, about six weeks before Easter.",
    ],
    links: [
      { label: "Easter outreach ideas for churches", href: "/blog/easter-outreach-ideas-for-churches" },
      { label: "How to follow up with visitors", href: "/blog/how-to-follow-up-with-christmas-visitors" },
    ],
  },
];

export const ANSWER_BY_ID = new Map(ANSWERS.map((a) => [a.id, a]));

/**
 * Lowercased text an answer should be findable by. Rendered into a data
 * attribute so the on-page filter never has to read the DOM's own text (which
 * would make it depend on markup) or ship a copy of the answers as JSON.
 */
export function haystack(a: Answer): string {
  return [a.q, a.short, a.topic, ...(a.links?.map((l) => l.label) ?? [])]
    .join(" ")
    .toLowerCase();
}

export function answersIn(topic: TopicKey): Answer[] {
  return ANSWERS.filter((a) => a.topic === topic);
}
