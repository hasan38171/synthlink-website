import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Contact";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage("Talk to us on the app you use");
}
