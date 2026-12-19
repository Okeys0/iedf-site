import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const site = getSiteUrl();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/admin/", "/api/", "/en/donate/thanks", "/ig/donate/thanks"],
    },
    sitemap: `${site}/sitemap.xml`,
    host: site,
  };
}
