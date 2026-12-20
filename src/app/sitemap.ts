import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const paths = [
  "",
  "/xrp-price-prediction",
  "/xrp-price",
  "/xrp-price-history",
  "/xrp-calculator",
  "/how-to-buy-xrp",
  "/about",
  "/privacy-policy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${SITE.url}${path || "/"}`,
    lastModified: new Date(),
    changeFrequency:
      path === "" || path.includes("price") || path === "/xrp-calculator" ? "hourly" : "weekly",
    priority:
      path === ""
        ? 1
        : path === "/xrp-price-prediction" || path === "/xrp-calculator"
          ? 0.9
          : 0.7,
  }));
}
