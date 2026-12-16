import { ArrowDown, ArrowRight, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";

export function Hero({ locale, headline, supporting }: { locale: Locale; headline: string; supporting: string }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-media"><Image src="/images/hero-expedition.webp" alt={locale === "en" ? "Safari vehicle crossing an African grassland at sunset" : "Véhicule de safari traversant une savane africaine au coucher du soleil"} fill priority sizes="100vw" /></div>
      <div className="hero-scrim" />
      <div className="hero-texture" />
      <div className="hero-content">
        <div className="hero-heading-row hero-reveal">
          <span className="eyebrow hero-eyebrow">{locale === "en" ? "Chapter 01 — The African Expedition" : "Chapitre 01 — L'Expédition Africaine"}</span>
          <span className="hero-coordinates" aria-label={locale === "en" ? "Morocco to Egypt" : "Du Maroc à l'Égypte"}>31.6°N <span aria-hidden="true">→</span> 26.8°N</span>
        </div>
        <h1 id="hero-title" className="hero-reveal">{headline}</h1>
        <p className="lede hero-reveal">{supporting}</p>
        <div className="hero-actions hero-reveal">
          <Link href={`/${locale}/journey`} className="button button-primary">{locale === "en" ? "Explore Our Journey" : "Découvrir l'expédition"}<ArrowRight size={17} aria-hidden="true" /></Link>
          <Link href={`/${locale}/our-story`} className="button button-light"><Play size={16} aria-hidden="true" />{locale === "en" ? "Meet Beyond4" : "Découvrir Beyond4"}</Link>
        </div>
      </div>
      <div className="hero-index"><span className="hero-index-line" aria-hidden="true" /><ArrowDown size={16} aria-hidden="true" />{locale === "en" ? "Scroll to explore" : "Défiler pour explorer"}</div>
    </section>
  );
}
