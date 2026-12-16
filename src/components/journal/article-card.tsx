import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { formatDate } from "@/lib/i18n";

export type ArticleCardData = {
  id: string;
  featuredImage: string;
  featuredImageAlt: string;
  publishedAt: Date | null;
  translation: { slug: string; title: string; excerpt: string; readingMinutes: number };
  categories: { category: { nameEn: string; nameFr: string } }[];
  countries: { country: { nameEn: string; nameFr: string } }[];
};

const fallbacks = ["/images/story-coast.webp", "/images/route-desert.webp", "/images/story-camp.webp"];

export function ArticleCard({ article, locale, index = 0 }: { article: ArticleCardData; locale: Locale; index?: number }) {
  const category = article.categories[0]?.category;
  const country = article.countries[0]?.country;
  const image = article.featuredImage.endsWith(".svg") ? fallbacks[index % fallbacks.length] : article.featuredImage;
  return (
    <Link className="article-card" href={`/${locale}/journal/${article.translation.slug}`}>
      <div className="article-image"><Image src={image} alt={article.featuredImageAlt} fill sizes="(max-width: 760px) 100vw, 55vw" /></div>
      <div className="article-body">
        <div className="article-meta"><span>{category ? category[locale === "en" ? "nameEn" : "nameFr"] : "Journal"}</span>{country && <span>{country[locale === "en" ? "nameEn" : "nameFr"]}</span>}<span>{article.translation.readingMinutes} min</span>{article.publishedAt && <time dateTime={article.publishedAt.toISOString()}>{formatDate(article.publishedAt, locale)}</time>}</div>
        <h3>{article.translation.title}</h3>
        <p style={{ color: "var(--muted)" }}>{article.translation.excerpt}</p>
      </div>
    </Link>
  );
}
