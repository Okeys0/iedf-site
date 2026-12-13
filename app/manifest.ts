import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ikeduru Economic Development Forum",
    short_name: "IEDF",
    description:
      "A diaspora-home founded, apolitical forum working toward a self-sustaining Ikeduru, Imo State, Nigeria.",
    start_url: "/en",
    scope: "/",
    display: "standalone",
    background_color: "#07140f",
    theme_color: "#0c3b2e",
    lang: "en",
    icons: [
      { src: "/images/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/images/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
