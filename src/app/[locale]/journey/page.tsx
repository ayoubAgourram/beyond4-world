import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { JourneyMap } from "@/components/maps/journey-map";
import { isLocale } from "@/lib/i18n";
import { getExpedition } from "@/services/public-content";

type JourneyPageProps = { params: Promise<{ locale: string }> };

export default async function JourneyPage({ params }: JourneyPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const expedition = await getExpedition();
  if (!expedition) notFound();
  return <main id="main-content"><PageHero eyebrow={locale === "en" ? "Chapter 01" : "Chapitre 01"} title={locale === "en" ? expedition.nameEn : expedition.nameFr} intro={locale === "en" ? expedition.summaryEn : expedition.summaryFr} image="/images/route-desert.webp" /><section className="section shell"><div className="journey-layout"><div><span className="eyebrow">{locale === "en" ? "Provisional route" : "Itinéraire provisoire"}</span><h2 className="section-title">{locale === "en" ? expedition.sloganEn : expedition.sloganFr}</h2><p className="lede">{locale === "en" ? "Road access, maritime transport, borders and every overnight location remain under review. Published markers are deliberately broad and delayed." : "L'accès routier, le transport maritime, les frontières et chaque emplacement nocturne restent à l'étude. Les repères publiés sont volontairement larges et différés."}</p></div><div className="map-frame" style={{ background: "#18251f", padding: "1rem" }}><JourneyMap locale={locale} countries={expedition.countries} segments={expedition.segments} checkpoints={expedition.checkpoints} /><p className="map-note">{locale === "en" ? "No live GPS. No exact campsites. No claim that each country is connected by a safe road." : "Aucun GPS en direct. Aucun camping exact. Aucune affirmation que chaque pays est relié par une route sûre."}</p></div></div></section><section className="section" style={{ background: "#e9e1d2" }}><div className="shell"><h2 className="section-title">{locale === "en" ? "Text alternative & country list" : "Alternative textuelle et liste des pays"}</h2><ol style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1px", background: "var(--border)", listStyle: "none", margin: 0, padding: 0 }}>{expedition.countries.map((country, index) => <li key={country.id} style={{ background: "#e9e1d2", padding: "1.2rem" }}><span style={{ color: "var(--sunset-terracotta)", fontSize: ".72rem", fontWeight: 800 }}>{String(index + 1).padStart(2, "0")}</span><h3 style={{ fontSize: "1.5rem", margin: ".6rem 0" }}><Link href={`/${locale}/explore/${country.slug}`}>{country[locale === "en" ? "nameEn" : "nameFr"]}</Link></h3><span className="status-pill">{country.status}</span></li>)}</ol></div></section></main>;
}
