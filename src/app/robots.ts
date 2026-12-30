import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/spot-rules";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      // spot data and photos are needed to render the public pages
      allow: ["/", "/api/spots", "/api/photos/"],
      disallow: ["/api/", "/account", "/add"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
