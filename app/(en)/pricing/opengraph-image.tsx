import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Pricing";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage("Pay only for submissions made");
}
