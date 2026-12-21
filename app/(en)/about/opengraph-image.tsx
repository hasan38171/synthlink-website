import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "About us";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage("A team that applies the way you would, every time");
}
