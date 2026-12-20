import { socialCard, socialCardSize } from "@/lib/social-card";

export const alt = "Holy Week in 8 Days | Jesus Festival Movement";
export const size = socialCardSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return socialCard({ eyebrow: "Free Easter reading plan", title: "Holy Week", accent: "in 8 days.", description: "Palm Sunday to Easter morning in Mark's Gospel, one day at a time." });
}
