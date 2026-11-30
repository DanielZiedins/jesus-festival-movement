import { socialCard, socialCardSize } from "@/lib/social-card";

export const alt = "Advent Prayer Guide For Your City — Jesus Festival Movement";
export const size = socialCardSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return socialCard({ eyebrow: "Free printable · Advent", title: "Advent prayer guide", accent: "for your city.", description: "Four weeks of Hope, Peace, Joy and Love — Scripture, prayers and one action each week." });
}
