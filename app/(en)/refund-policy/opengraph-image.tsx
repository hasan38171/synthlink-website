import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Refund policy";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage("Refund policy");
}
