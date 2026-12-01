import type { MetadataRoute } from "next";
import { publicPages, site } from "@/lib/config/site";

/** Only published pages. Hidden pre-launch routes are deliberately excluded. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  return publicPages.map((path) => ({
    url: `${base}${path === "/" ? "" : path}`,
    changeFrequency: path === "/" || path === "/launch" ? "daily" : "weekly",
    priority: path === "/" ? 1 : path === "/launch" ? 0.9 : 0.6,
  }));
}
