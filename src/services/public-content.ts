import { cache } from "react";
import { prisma } from "@/lib/db";
import { localized, type Locale } from "@/lib/i18n";

export const getSiteSettings = cache(async () => prisma.siteSettings.findUnique({ where: { id: "site" } }));

export const getExpedition = cache(async () => prisma.expedition.findFirst({
  where: { isCurrent: true, status: "PUBLISHED" },
  include: { statistics: true, countries: { orderBy: { displayOrder: "asc" } }, checkpoints: { where: { published: true }, orderBy: { displayOrder: "asc" } }, segments: { include: { fromCountry: true, toCountry: true }, orderBy: { displayOrder: "asc" } } },
}));

export const getPublishedArticles = cache(async (locale: Locale, limit = 20) => {
  const articles = await prisma.article.findMany({
    where: { status: "PUBLISHED", publishedAt: { lte: new Date() } },
    include: { translations: true, categories: { include: { category: true } }, countries: { include: { country: true } }, tags: { include: { tag: true } } },
    orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
    take: limit,
  });
  return articles.flatMap((article) => {
    const translation = localized(article.translations, locale);
    return translation ? [{ ...article, translation }] : [];
  });
});

export const getArticle = cache(async (locale: Locale, slug: string) => {
  const article = await prisma.article.findFirst({
    where: { status: "PUBLISHED", translations: { some: { slug, locale } } },
    include: { translations: true, categories: { include: { category: true } }, countries: { include: { country: true } }, galleryAssets: true },
  });
  if (!article) return null;
  const translation = localized(article.translations, locale);
  return translation ? { ...article, translation } : null;
});

export const getCountries = cache(async () => prisma.country.findMany({ orderBy: { displayOrder: "asc" }, include: { checkpoints: { where: { published: true }, orderBy: { displayOrder: "asc" } }, articleCountries: { where: { article: { status: "PUBLISHED" } }, include: { article: { include: { translations: true } } } } } }));

export const getCountry = cache(async (slug: string) => prisma.country.findUnique({ where: { slug }, include: { checkpoints: { where: { published: true }, orderBy: { displayOrder: "asc" } }, articleCountries: { where: { article: { status: "PUBLISHED" } }, include: { article: { include: { translations: true } } } } } }));

export const getSocialPublications = cache(async (limit = 20) => prisma.socialPublication.findMany({ where: { status: "PUBLISHED" }, orderBy: [{ featured: "desc" }, { displayOrder: "asc" }], take: limit }));

export const getProducts = cache(async (limit = 20) => prisma.product.findMany({ where: { status: "PUBLISHED" }, include: { category: true }, orderBy: [{ featured: "desc" }, { createdAt: "asc" }], take: limit }));

export const getProduct = cache(async (slug: string) => prisma.product.findUnique({ where: { slug, status: "PUBLISHED" }, include: { category: true } }));

export const getHomeContent = cache(async (locale: Locale) => {
  const [settings, expedition, articles, socials, products] = await Promise.all([
    getSiteSettings(),
    getExpedition(),
    getPublishedArticles(locale, 5),
    getSocialPublications(3),
    getProducts(6),
  ]);
  return { settings, expedition, articles, socials, products };
});
