import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { isLocale, localized } from "@/lib/i18n";
import { getCountry } from "@/services/public-content";

type CountryPageProps = { params: Promise<{ locale: string; "country-slug": string }> };

export async function generateMetadata({ params }: CountryPageProps): Promise<Metadata> {
  const { locale, "country-slug": slug } = await params;
  const country = await getCountry(slug);
  if (!isLocale(locale) || !country) return {};
  return { title: locale === "en" ? country.nameEn : country.nameFr, description: locale === "en" ? country.summaryEn : country.summaryFr };
}

export default async function CountryPage({ params }: CountryPageProps) {
  const { locale, "country-slug": slug } = await params;
  if (!isLocale(locale)) notFound();
  const country = await getCountry(slug);
  if (!country) notFound();
  const stories = country.articleCountries.map(({ article }) => ({ article, translation: localized(article.translations, locale) })).filter((item): item is NonNullable<typeof item> => Boolean(item.translation));
  return <main id="main-content"><PageHero eyebrow={locale === "en" ? `Country profile · ${country.isoCode}` : `Fiche pays · ${country.isoCode}`} title={country[locale === "en" ? "nameEn" : "nameFr"]} intro={country[locale === "en" ? "summaryEn" : "summaryFr"]} image="/images/story-coast.webp" /><section className="section shell"><div className="editorial-grid"><div><span className="product-status">{country.status} · {locale === "en" ? "Provisional" : "Provisoire"}</span><h2 className="section-title" style={{ marginTop: "1.5rem" }}>{locale === "en" ? "Planning with humility." : "Préparer avec humilité."}</h2><p className="lede">{locale === "en" ? "This profile is a research starting point, not a claim that travel is complete, a route is safe, or every region is suitable. Decisions will be updated with current local guidance." : "Cette fiche est un point de départ pour la recherche, pas l'affirmation qu'un voyage est terminé, qu'une route est sûre ou que chaque région convient. Les décisions suivront les informations locales à jour."}</p></div><aside style={{ borderTop: "3px solid var(--golden-ochre)", paddingTop: "1rem" }}><h2 style={{ fontSize: "1.6rem" }}>{locale === "en" ? "Published planning points" : "Points de préparation publiés"}</h2>{country.checkpoints.length ? country.checkpoints.map((point) => <div key={point.id} style={{ borderTop: "1px solid var(--border)", padding: "1rem 0" }}><strong>{point.name}</strong><p style={{ color: "var(--muted)", fontSize: ".85rem" }}>{point.description}</p></div>) : <p style={{ color: "var(--muted)" }}>{locale === "en" ? "No approved checkpoint published yet." : "Aucun point approuvé publié pour l'instant."}</p>}</aside></div></section>{stories.length > 0 && <section className="section" style={{ background: "#e9e1d2" }}><div className="shell"><h2 className="section-title">{locale === "en" ? "Related stories" : "Récits liés"}</h2><div className="country-grid">{stories.map(({ article, translation }) => <Link key={article.id} href={`/${locale}/journal/${translation!.slug}`} className="product-card"><h3>{translation!.title}</h3><p>{translation!.excerpt}</p></Link>)}</div></div></section>}</main>;
}
