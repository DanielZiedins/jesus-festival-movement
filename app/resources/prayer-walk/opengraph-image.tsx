import { socialCard, socialCardSize } from "@/lib/social-card";

export const alt = "Prayer Walk Guide — Jesus Festival Movement";
export const size = socialCardSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return socialCard({ eyebrow: "Free guide · Prayer", title: "Pray for your city,", accent: "one street at a time.", description: "A short, practical guide to prayer walking your neighbourhood." });
}
