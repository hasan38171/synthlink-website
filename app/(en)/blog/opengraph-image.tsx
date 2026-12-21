import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Blog";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage("Straight answers for international job seekers");
}
