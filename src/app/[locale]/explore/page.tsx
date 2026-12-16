import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { isLocale } from "@/lib/i18n";
import { getCountries } from "@/services/public-content";

type ExplorePageProps = { params: Promise<{ locale: string }> };

export default async function ExplorePage({ params }: ExplorePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const countries = await getCountries();
  return <main id="main-content"><PageHero eyebrow={locale === "en" ? "Explore the route" : "Explorer l'itinéraire"} title={locale === "en" ? "A continent of cultures, not a checklist." : "Un continent de cultures, pas une liste à cocher."} intro={locale === "en" ? "Fifteen representative country records provide a provisional frame for research, respectful encounters and future local stories." : "Quinze fiches pays représentatives servent de cadre provisoire à la recherche, aux rencontres respectueuses et aux futurs récits locaux."} image="/images/story-camp.webp" /><section className="section shell"><div className="country-grid">{countries.map((country, index) => <Link key={country.id} href={`/${locale}/explore/${country.slug}`} style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem" }}><div style={{ position: "relative", aspectRatio: "4 / 3", overflow: "hidden", background: "#ddd4c4" }}><Image src={index % 3 === 0 ? "/images/story-coast.webp" : index % 3 === 1 ? "/images/route-desert.webp" : "/images/story-camp.webp"} alt="" fill sizes="(max-width:760px) 100vw, 33vw" style={{ objectFit: "cover", filter: "saturate(.82)" }} /></div><span className="product-status" style={{ marginTop: "1rem" }}>{country.status}</span><h2 style={{ fontSize: "2rem", margin: ".7rem 0" }}>{country[locale === "en" ? "nameEn" : "nameFr"]}</h2><p style={{ color: "var(--muted)", fontSize: ".9rem" }}>{country[locale === "en" ? "summaryEn" : "summaryFr"]}</p></Link>)}</div></section></main>;
}
