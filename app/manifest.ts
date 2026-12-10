import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "interio_by_ram | Interior Design Studio",
    short_name: "interio_by_ram",
    description: "Independent interior design studio of Ramanath A.R. in Bengaluru & Trivandrum.",
    start_url: "/",
    display: "standalone",
    background_color: "#171715",
    theme_color: "#171715",
    icons: [
      { src: "/icon.png", sizes: "256x256", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
