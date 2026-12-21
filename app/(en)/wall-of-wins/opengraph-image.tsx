import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Wall of Wins";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage("Offers, interviews and referrals our students received");
}
