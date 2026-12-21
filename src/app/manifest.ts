import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "Horizon Hoops", short_name: "HH", description: "Beyond the Court.", start_url: "/", display: "standalone", background_color: "#0A0A0A", theme_color: "#0A0A0A", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] };
}
