import type { MetadataRoute } from "next";
import { colors, themeColor } from "@/design/tokens";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SynthLink",
    short_name: "SynthLink",
    description: "Résumé submission and internal referrals for international students in the US and Hong Kong.",
    start_url: "/",
    display: "browser",
    background_color: colors.white,
    theme_color: themeColor,
    icons: [{ src: "/brand/synthlink-mark-512.png", sizes: "512x512", type: "image/png", purpose: "any" }],
  };
}
