import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "SynthLink · Real people apply for you";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage("Land interviews faster with real people applying for you");
}
