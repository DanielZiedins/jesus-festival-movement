import { socialCard, socialCardSize } from "@/lib/social-card";

export const alt = "The Christmas Story in 12 Days — Jesus Festival Movement";
export const size = socialCardSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return socialCard({ eyebrow: "Free Advent reading plan", title: "The Christmas story", accent: "in 12 days.", description: "Twelve short readings from Isaiah to John, finishing on Christmas Eve." });
}
