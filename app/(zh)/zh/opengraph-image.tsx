import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "SynthLink · Real people apply for you";
export const size = ogSize;
export const contentType = ogContentType;

// The OG font is Latin-only (no Chinese web fonts are downloaded), so the card title stays in English.
export default function Image() {
  return ogImage("Real people apply for you: US and Hong Kong", "Chinese home · synthlinkglobal.com/zh");
}
