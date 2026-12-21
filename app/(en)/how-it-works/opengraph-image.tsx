import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "How it works";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage("From your résumé to your first submissions");
}
