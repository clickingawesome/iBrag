import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "iBrag",
    short_name: "iBrag",
    description: "Career prep from the hiring side of the desk.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f8f7",
    theme_color: "#193f52",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
