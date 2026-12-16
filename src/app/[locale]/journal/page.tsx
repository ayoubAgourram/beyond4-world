import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JournalBrowser } from "@/components/journal/journal-browser";
import { PageHero } from "@/components/layout/page-hero";
import { isLocale } from "@/lib/i18n";
import { getPublishedArticles } from "@/services/public-content";

type JournalPageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: JournalPageProps): Promise<Metadata> {
  const { locale } = await params;
  return { title: locale === "fr" ? "Journal" : "Journal", description: locale === "fr" ? "Récits de préparation, apprentissage et voyage de Beyond4." : "Beyond4 stories about preparation, learning and the road." };
}

export default async function JournalPage({ params }: JournalPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const articles = await getPublishedArticles(locale, 50);
  return <main id="main-content"><PageHero eyebrow={locale === "en" ? "The Beyond4 Journal" : "Le Journal Beyond4"} title={locale === "en" ? "Stories from preparation to horizon." : "Des préparatifs à l'horizon."} intro={locale === "en" ? "Honest field notes about family travel, route planning, education, camping and the choices behind a 12-to-24-month expedition." : "Des notes honnêtes sur le voyage en famille, la préparation de l'itinéraire, l'éducation, le camping et les choix d'une expédition de 12 à 24 mois."} image="/images/story-coast.webp" /><section className="section shell"><JournalBrowser articles={articles} locale={locale} /></section></main>;
}
