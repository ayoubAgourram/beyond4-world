import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const production = process.env.NEXT_PUBLIC_ENVIRONMENT === "production";
  return production
    ? { rules: [{ userAgent: "*", allow: "/", disallow: ["/admin/"] }], sitemap: `${base}/sitemap.xml` }
    : { rules: [{ userAgent: "*", disallow: "/" }] };
}
