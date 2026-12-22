import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VIGIE",
    short_name: "VIGIE",
    description:
      "VIGIE watches your business conversations, remembers important commitments and requests, and surfaces what needs your attention.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#1c1916",
    theme_color: "#1c1916",
    lang: "en",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
