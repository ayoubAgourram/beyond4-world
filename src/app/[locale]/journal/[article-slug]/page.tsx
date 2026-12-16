import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import { ArticleCard } from "@/components/journal/article-card";
import { ReadingProgress } from "@/components/journal/reading-progress";
import { ShareArticle } from "@/components/journal/share-article";
import { formatDate, isLocale } from "@/lib/i18n";
import { getArticle, getPublishedArticles } from "@/services/public-content";

type ArticlePageProps = { params: Promise<{ locale: string; "article-slug": string }> };

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { locale, "article-slug": slug } = await params;
  if (!isLocale(locale)) return {};
  const article = await getArticle(locale, slug);
  if (!article) return {};
  return { title: article.translation.seoTitle ?? article.translation.title, description: article.translation.seoDescription ?? article.translation.excerpt, openGraph: { type: "article", title: article.translation.title, description: article.translation.excerpt, images: [article.featuredImage] } };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { locale, "article-slug": slug } = await params;
  if (!isLocale(locale)) notFound();
  const article = await getArticle(locale, slug);
  if (!article) notFound();
  const allArticles = await getPublishedArticles(locale, 6);
  const related = allArticles.filter((item) => item.id !== article.id).slice(0, 2);
  const category = article.categories[0]?.category;
  const hero = article.featuredImage.endsWith(".svg") ? "/images/story-coast.webp" : article.featuredImage;
  return <main id="main-content"><ReadingProgress /><header style={{ paddingTop: "10rem", background: "var(--warm-ivory)" }}><div className="shell" style={{ maxWidth: "72rem" }}><Link href={`/${locale}/journal`} className="text-link">← {locale === "en" ? "Back to journal" : "Retour au journal"}</Link><div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.3fr) minmax(16rem,.7fr)", gap: "3rem", alignItems: "end", marginTop: "3rem" }}><div><span className="eyebrow">{category ? (locale === "en" ? category.nameEn : category.nameFr) : "Beyond4 Journal"}</span><h1 style={{ fontSize: "clamp(3rem,6vw,6.2rem)", marginBottom: "1.2rem" }}>{article.translation.title}</h1><p className="lede">{article.translation.excerpt}</p></div><div style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem", fontSize: ".78rem", color: "var(--muted)" }}><p>{article.translation.readingMinutes} min · {article.publishedAt ? formatDate(article.publishedAt, locale) : ""}</p><p>{locale === "en" ? "Demonstration planning article. It does not describe completed travel." : "Article de préparation de démonstration. Il ne décrit pas un voyage déjà réalisé."}</p></div></div></div><div style={{ position: "relative", aspectRatio: "16 / 7", marginTop: "3rem" }}><Image src={hero} alt={article.featuredImageAlt} fill priority sizes="100vw" style={{ objectFit: "cover" }} /></div></header><section className="content-page"><article className="prose"><ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSanitize]}>{article.translation.body}</ReactMarkdown><div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", borderTop: "1px solid var(--border)", paddingTop: "2rem", marginTop: "3rem" }}><div><strong>{locale === "en" ? "Share this story" : "Partager ce récit"}</strong><p style={{ marginBottom: 0, fontSize: ".8rem" }}>{locale === "en" ? "Only the article URL is shared." : "Seule l'adresse de l'article est partagée."}</p></div><ShareArticle title={article.translation.title} label={locale === "en" ? "Share" : "Partager"} /></div></article></section>{related.length > 0 && <section className="section" style={{ background: "#e9e1d2" }}><div className="shell"><h2 className="section-title">{locale === "en" ? "Continue the story." : "Poursuivre l'histoire."}</h2><div className="editorial-grid">{related.map((item, index) => <ArticleCard key={item.id} article={item} locale={locale} index={index} />)}</div></div></section>}</main>;
}
