import { ArrowRight, Compass, TentTree, UsersRound } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { Hero } from "@/components/home/hero";
import { JourneyPreview } from "@/components/home/journey-preview";
import { ArticleCard } from "@/components/journal/article-card";
import { copy, isLocale } from "@/lib/i18n";
import { getHomeContent } from "@/services/public-content";

type HomePageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: { canonical: `/${locale}`, languages: { en: "/en", fr: "/fr" } }, title: locale === "fr" ? "Quatre vies. Des horizons infinis." : "Four lives. Endless horizons." };
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { settings, expedition, articles, socials, products } = await getHomeContent(locale);
  if (!settings || !expedition) return <main className="content-page shell">Beyond4 setup is incomplete. Run <code>npm run db:setup</code>.</main>;
  const strings = copy[locale];
  const stats = expedition.statistics;

  return (
    <main id="main-content">
      <Hero locale={locale} headline={locale === "en" ? settings.heroHeadlineEn : settings.heroHeadlineFr} supporting={locale === "en" ? settings.heroSupportingEn : settings.heroSupportingFr} />

      <section className="stats-band" aria-label={locale === "en" ? "Expedition statistics" : "Statistiques de l'expédition"}>
        <div className="shell stats-grid">
          <div className="stat"><UsersRound aria-hidden="true" size={20} /><strong>{stats?.travellers ?? 4}</strong><span>{locale === "en" ? "Explorers" : "Explorateurs"}</span></div>
          <div className="stat"><Compass aria-hidden="true" size={20} /><strong>{stats?.vehicles ?? 1}</strong><span>{locale === "en" ? "Vehicle" : "Véhicule"}</span></div>
          <div className="stat"><TentTree aria-hidden="true" size={20} /><strong>{stats?.durationMonthsMin ?? 12}–{stats?.durationMonthsMax ?? 24}</strong><span>{locale === "en" ? "Months planned" : "Mois prévus"}</span></div>
          <div className="stat"><strong style={{ fontSize: "clamp(2rem, 3vw, 3.3rem)" }}>MA → EG</strong><span>{locale === "en" ? "Morocco to Egypt" : "Maroc à Égypte"}</span></div>
        </div>
      </section>

      <JourneyPreview locale={locale} countries={expedition.countries} />

      <section className="section shell">
        <div className="section-heading">
          <div><span className="eyebrow">{locale === "en" ? "Field notes before departure" : "Notes de terrain avant le départ"}</span><h2 className="section-title">{locale === "en" ? "Latest from the journal." : "Le dernier du journal."}</h2></div>
          <Link href={`/${locale}/journal`} className="text-link">{locale === "en" ? "Read our journal" : "Lire le journal"}<ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="editorial-grid">
          {articles[0] && <ArticleCard article={articles[0]} locale={locale} index={0} />}
          <div className="side-stories">{articles.slice(1, 4).map((article, index) => <ArticleCard key={article.id} article={article} locale={locale} index={index + 1} />)}</div>
        </div>
        <p style={{ color: "var(--muted)", fontSize: ".72rem", marginTop: "1.8rem" }}>{locale === "en" ? "The stories currently shown are clearly labeled planning and demonstration content." : "Les récits affichés sont clairement identifiés comme préparation et démonstration."}</p>
      </section>

      <section className="section social-band">
        <div className="shell">
          <div className="social-heading"><span className="eyebrow">{locale === "en" ? "Three channels. One journey." : "Trois canaux. Un même voyage."}</span><h2 className="section-title">{locale === "en" ? "See the world in motion." : "Voir le monde en mouvement."}</h2></div>
          <div className="social-grid">
            {socials.map((item, index) => <Link key={item.id} href={`/${locale}/social`} className="social-card"><Image src={index === 0 ? "/images/hero-expedition.webp" : index === 1 ? "/images/story-coast.webp" : "/images/route-desert.webp"} alt={locale === "en" ? item.titleEn : item.titleFr} fill sizes="(max-width: 760px) 100vw, 33vw" /><div className="social-content"><span className="social-platform">{item.platform}</span><h3>{locale === "en" ? item.titleEn : item.titleFr}</h3><p style={{ color: "rgba(255,255,255,.7)", marginBottom: 0 }}>{locale === "en" ? "Curated local demonstration card" : "Carte locale de démonstration"}</p></div></Link>)}
          </div>
        </div>
      </section>

      <section className="family-section">
        <div className="family-image"><Image src="/images/route-desert.webp" alt={locale === "en" ? "African landscape representing the Beyond4 family expedition plan" : "Paysage africain représentant le projet familial Beyond4"} fill sizes="60vw" /><p className="family-note">{locale === "en" ? "Placeholder expedition visual. No family identity, children or real location is implied." : "Visuel provisoire de l'expédition. Aucune identité familiale, enfant ou localisation réelle n'est suggérée."}</p></div>
        <div className="family-copy"><span className="eyebrow" style={{ color: "var(--golden-ochre)" }}>{locale === "en" ? "Meet Beyond4" : "Découvrir Beyond4"}</span><h2 className="section-title">{locale === "en" ? "The world is our classroom." : "Le monde est notre salle de classe."}</h2><p className="lede">{locale === "en" ? "Beyond4 is built around four people choosing a slower, more attentive way to discover the world: family first, local knowledge always, and learning shaped by real encounters." : "Beyond4 réunit quatre personnes choisissant une façon plus lente et plus attentive de découvrir le monde : la famille d'abord, les connaissances locales toujours, et un apprentissage nourri par les rencontres."}</p><Link href={`/${locale}/our-story`} className="text-link" style={{ alignSelf: "flex-start", marginTop: "1rem" }}>{locale === "en" ? "Our story" : "Notre histoire"}<ArrowRight size={16} aria-hidden="true" /></Link></div>
      </section>

      <section className="section shell">
        <div className="section-heading"><div><span className="eyebrow">{locale === "en" ? "Expedition concepts" : "Concepts d'expédition"}</span><h2 className="section-title">{locale === "en" ? "Made for the journey." : "Pensé pour le voyage."}</h2></div><Link href={`/${locale}/shop`} className="text-link">{locale === "en" ? "Discover the collection" : "Découvrir la collection"}<ArrowRight size={16} /></Link></div>
        <div className="product-grid">{products.slice(0, 3).map((product, index) => <Link key={product.id} href={`/${locale}/shop/${product.slug}`} className="product-card"><div className="product-image"><Image src={index === 1 ? "/images/story-camp.webp" : "/images/route-desert.webp"} alt={locale === "en" ? product.nameEn : product.nameFr} width={800} height={1000} style={{ opacity: ".82", mixBlendMode: index === 1 ? "screen" : "multiply" }} /></div><span className="product-status">{strings.comingSoon} · {strings.demo}</span><h3>{locale === "en" ? product.nameEn : product.nameFr}</h3><p>{locale === "en" ? product.shortDescriptionEn : product.shortDescriptionFr}</p></Link>)}</div>
      </section>

      <section className="split-cta"><div><span className="eyebrow" style={{ color: "#ffe2bc" }}>{locale === "en" ? "Partnerships" : "Partenariats"}</span><h2 className="section-title">{locale === "en" ? "Let's Go Beyond Together." : "Allons plus loin ensemble."}</h2></div><div><p className="lede">{locale === "en" ? "Beyond4 is preparing thoughtful collaborations with travel, automotive, camping, outdoor and technology brands. No sponsors are implied until agreements are confirmed." : "Beyond4 prépare des collaborations réfléchies avec des marques de voyage, automobile, camping, outdoor et technologie. Aucun sponsor n'est annoncé avant accord confirmé."}</p><Link href={`/${locale}/partners`} className="button button-light" style={{ marginTop: "1.4rem" }}>{locale === "en" ? "Become a partner" : "Devenir partenaire"}<ArrowRight size={17} /></Link></div></section>

      <section id="newsletter" className="section newsletter-section"><div className="shell newsletter-layout"><div><span className="eyebrow">{locale === "en" ? "Letters from the road" : "Lettres de la route"}</span><h2 className="section-title">{locale === "en" ? "The road never ends. Neither does the story." : "La route ne finit jamais. L'histoire non plus."}</h2></div><div><p className="lede" style={{ marginBottom: "1.2rem" }}>{locale === "en" ? "Subscribe locally to follow launch updates, expedition planning and new journal entries. No email is sent in this MVP." : "Abonnez-vous localement aux nouveautés du lancement, de la préparation et du journal. Aucun e-mail n'est envoyé par ce MVP."}</p><NewsletterForm locale={locale} compact /></div></div></section>
    </main>
  );
}
