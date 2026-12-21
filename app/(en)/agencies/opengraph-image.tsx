import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "For agencies";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage("Your students' job search, run by our team");
}
