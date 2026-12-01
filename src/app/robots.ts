import type { MetadataRoute } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** Only the public marketing pages are meant for search engines. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/$", "/for-schools"],
      disallow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
