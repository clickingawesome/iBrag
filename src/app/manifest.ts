import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "iBrag",
    short_name: "iBrag",
    description: "Career prep from the hiring side of the desk.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf7f1",
    theme_color: "#1f2a44",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
