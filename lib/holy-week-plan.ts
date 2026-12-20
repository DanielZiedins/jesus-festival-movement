import type { PlanDay } from "./john-plan";

/**
 * Holy Week in 8 days: Palm Sunday to Easter Sunday through Mark's Gospel,
 * one reading for each day of the week it happened. Shared by the page, its
 * HowTo schema, llms.txt and the live Easter panel.
 */
export const HOLY_WEEK_PLAN: PlanDay[] = [
  { day: 1, ref: "Mark 11:1–11", title: "Palm Sunday: the King rides in", key: "Mark 11:9", ask: "The crowd welcomed a king. What kind of king did they expect, and what kind came?" },
  { day: 2, ref: "Mark 11:12–19", title: "Monday: Jesus clears the temple", key: "Mark 11:17", ask: "What did Jesus want God's house to be? What might He clear out of your life?" },
  { day: 3, ref: "Mark 12:28–34", title: "Tuesday: the greatest commandment", key: "Mark 12:30–31", ask: "Which is harder for you right now: loving God with everything, or loving your neighbour?" },
  { day: 4, ref: "Mark 14:1–11", title: "Wednesday: anointed at Bethany", key: "Mark 14:9", ask: "The woman gave Jesus her most precious thing. What would that be for you?" },
  { day: 5, ref: "Mark 14:12–42", title: "Thursday: the Last Supper and Gethsemane", key: "Mark 14:36", ask: "How does Jesus' prayer in the garden help you pray when things are hard?" },
  { day: 6, ref: "Mark 15:1–39", title: "Good Friday: the cross", key: "Mark 15:39", ask: "What did the centurion see that made him say, \"Surely this man was the Son of God\"?" },
  { day: 7, ref: "Mark 15:40–47", title: "Holy Saturday: the silent tomb", key: "Mark 15:46", ask: "The disciples waited without knowing what Sunday would bring. Where are you waiting on God?" },
  { day: 8, ref: "Mark 16:1–8", title: "Easter Sunday: He is risen", key: "Mark 16:6", ask: "The women were told to go and tell. Who could you tell about the empty tomb?" },
];
