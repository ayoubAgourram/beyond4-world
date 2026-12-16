import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";

type Country = { id: string; slug: string; nameEn: string; nameFr: string; status: string };

export function JourneyPreview({ locale, countries }: { locale: Locale; countries: Country[] }) {
  return (
    <section className="section journey-band">
      <div className="shell journey-layout">
        <div className="journey-intro">
          <span className="eyebrow journey-eyebrow">{locale === "en" ? "One direction. Many possible roads." : "Une direction. Plusieurs routes possibles."}</span>
          <h2 className="section-title">{locale === "en" ? "The long way around Africa." : "Le long chemin autour de l'Afrique."}</h2>
          <p className="lede">{locale === "en" ? "A carefully provisional route shaped by seasons, borders, family rhythm and local knowledge. Select a country to follow its planning story." : "Un itinéraire volontairement provisoire, façonné par les saisons, les frontières, le rythme familial et les connaissances locales. Choisissez un pays pour suivre sa préparation."}</p>
          <Link href={`/${locale}/journey`} className="button button-light">{locale === "en" ? "Discover the route" : "Découvrir l'itinéraire"}<ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="map-frame itinerary-frame">
          <div className="itinerary-grid">
            {countries.map((country, index) => (
              <Link key={country.id} href={`/${locale}/explore/${country.slug}`} className={`itinerary-stop ${index === 0 ? "is-current" : ""}`}>
                <span className="itinerary-number">{String(index + 1).padStart(2, "0")}</span>
                <ArrowUpRight className="itinerary-arrow" size={16} aria-hidden="true" />
                <strong>{country[locale === "en" ? "nameEn" : "nameFr"]}</strong>
                <span className="itinerary-status"><span aria-hidden="true" />{country.status.toLowerCase()}</span>
              </Link>
            ))}
          </div>
          <p className="map-note">{locale === "en" ? "Provisional planning map. It does not imply every listed country is connected by a safe or available road." : "Carte de préparation provisoire. Elle n'indique pas que chaque pays listé est relié par une route sûre et accessible."}</p>
        </div>
      </div>
    </section>
  );
}
