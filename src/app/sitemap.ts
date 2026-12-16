import type { MetadataRoute } from "next";
import { getCountries, getProducts, getPublishedArticles } from "@/services/public-content";

const staticRoutes = ["", "/journey", "/journal", "/explore", "/social", "/gear", "/shop", "/our-story", "/partners", "/contact", "/privacy", "/terms"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const [articlesEn, articlesFr, countries, products] = await Promise.all([getPublishedArticles("en", 100), getPublishedArticles("fr", 100), getCountries(), getProducts(100)]);
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of ["en", "fr"]) {
    for (const route of staticRoutes) entries.push({ url: `${base}/${locale}${route}`, changeFrequency: "weekly", priority: route === "" ? 1 : 0.7 });
  }
  for (const article of articlesEn) entries.push({ url: `${base}/en/journal/${article.translation.slug}`, lastModified: article.updatedAt, changeFrequency: "monthly", priority: 0.7 });
  for (const article of articlesFr) entries.push({ url: `${base}/fr/journal/${article.translation.slug}`, lastModified: article.updatedAt, changeFrequency: "monthly", priority: 0.7 });
  for (const country of countries) for (const locale of ["en", "fr"]) entries.push({ url: `${base}/${locale}/explore/${country.slug}`, lastModified: country.updatedAt, changeFrequency: "monthly", priority: 0.6 });
  for (const product of products) for (const locale of ["en", "fr"]) entries.push({ url: `${base}/${locale}/shop/${product.slug}`, lastModified: product.updatedAt, changeFrequency: "monthly", priority: 0.5 });
  return entries;
}
