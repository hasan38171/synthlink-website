import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Services and packages";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage("Every service, and exactly how it is counted");
}
