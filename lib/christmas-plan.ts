import type { PlanDay } from "./john-plan";

/**
 * "The Christmas story in 12 days": from Isaiah's promise to John's "the Word
 * became flesh". Start on December 13 and finish on Christmas Eve. Shared by
 * the page, its HowTo schema and llms.txt.
 */
export const CHRISTMAS_PLAN: PlanDay[] = [
  { day: 1, ref: "Isaiah 9:2–7", title: "A child is promised", key: "Isaiah 9:6", ask: "Which of the four names in verse 6 do you most need Jesus to be this year?" },
  { day: 2, ref: "Luke 1:5–25", title: "A promise to Zechariah", key: "Luke 1:13", ask: "Zechariah had prayed for years. What have you stopped asking God for?" },
  { day: 3, ref: "Luke 1:26–38", title: "The angel visits Mary", key: "Luke 1:37", ask: "How does Mary's answer in verse 38 challenge you?" },
  { day: 4, ref: "Luke 1:39–56", title: "Mary's song", key: "Luke 1:46–47", ask: "What does Mary praise God for — and what would you add?" },
  { day: 5, ref: "Luke 1:57–80", title: "Zechariah's song", key: "Luke 1:78–79", ask: "What light did Zechariah say was coming, and who is it for?" },
  { day: 6, ref: "Matthew 1:18–25", title: "Joseph's choice", key: "Matthew 1:23", ask: "Where do you most need to know \"God with us\" today?" },
  { day: 7, ref: "Luke 2:1–7", title: "Born in Bethlehem", key: "Luke 2:7", ask: "Why might God have chosen such humble beginnings for His Son?" },
  { day: 8, ref: "Luke 2:8–20", title: "Shepherds and angels", key: "Luke 2:10–11", ask: "The shepherds told everyone what they'd seen. Who could you tell?" },
  { day: 9, ref: "Luke 2:21–40", title: "Simeon and Anna", key: "Luke 2:30–32", ask: "Simeon waited a lifetime. What did he finally see?" },
  { day: 10, ref: "Matthew 2:1–12", title: "The wise men", key: "Matthew 2:10–11", ask: "The wise men brought their best. What could you bring Jesus?" },
  { day: 11, ref: "Matthew 2:13–23", title: "Escape to Egypt", key: "Matthew 2:15", ask: "How did God protect His Son through Joseph's ordinary obedience?" },
  { day: 12, ref: "John 1:1–14", title: "The Word became flesh", key: "John 1:14", ask: "What does it mean to you that God came this close?" },
];
