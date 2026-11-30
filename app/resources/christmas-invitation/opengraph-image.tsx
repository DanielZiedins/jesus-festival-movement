import { socialCard, socialCardSize } from "@/lib/social-card";

export const alt = "Christmas Invitation Card Maker — Jesus Festival Movement";
export const size = socialCardSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return socialCard({ eyebrow: "Free tool · Christmas", title: "Christmas invitation", accent: "card maker.", description: "Add your church's details, preview it live, and print four cards per page." });
}
