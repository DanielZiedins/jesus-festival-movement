import { socialCard, socialCardSize } from "@/lib/social-card";

export const alt = "Response Team Training Card — Jesus Festival Movement";
export const size = socialCardSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return socialCard({ eyebrow: "Free printable · Teams", title: "Response team", accent: "training card.", description: "What your altar call and prayer team does when someone comes forward." });
}
