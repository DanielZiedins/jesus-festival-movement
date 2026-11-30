import { socialCard, socialCardSize } from "@/lib/social-card";

export const alt = "21 Days in the Gospel of John — Jesus Festival Movement";
export const size = socialCardSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return socialCard({ eyebrow: "Free reading plan", title: "21 days in", accent: "the Gospel of John.", description: "One chapter a day, a key verse and one question. Tick it off or print it." });
}
