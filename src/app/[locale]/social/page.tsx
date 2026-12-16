import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { formatDate, isLocale } from "@/lib/i18n";
import { getSocialPublications } from "@/services/public-content";

type SocialPageProps = { params: Promise<{ locale: string }> };

export default async function SocialPage({ params }: SocialPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const publications = await getSocialPublications();
  return <main id="main-content"><PageHero eyebrow={locale === "en" ? "Social media hub" : "Hub des réseaux sociaux"} title={locale === "en" ? "One journey. Three ways to follow." : "Un voyage. Trois façons de suivre."} intro={locale === "en" ? "Curated imagery and manually configured publication links. No follower counts, engagement, scraping or automatic synchronization are simulated." : "Images sélectionnées et liens configurés manuellement. Aucun nombre d'abonnés, engagement, scraping ou synchronisation automatique n'est simulé."} image="/images/hero-expedition.webp" />{(["INSTAGRAM", "TIKTOK", "YOUTUBE"] as const).map((platform, sectionIndex) => <section key={platform} className="section" style={{ background: sectionIndex % 2 ? "#e9e1d2" : "var(--warm-ivory)" }}><div className="shell"><div style={{ display: "flex", justifyContent: "space-between", gap: "2rem", alignItems: "end", marginBottom: "2.5rem" }}><div><span className="eyebrow">{platform}</span><h2 className="section-title">{platform === "INSTAGRAM" ? (locale === "en" ? "Photography & moments" : "Photographies & instants") : platform === "TIKTOK" ? (locale === "en" ? "Vertical field notes" : "Notes verticales") : (locale === "en" ? "Documentary episodes" : "Épisodes documentaires")}</h2></div></div><div className="social-grid">{publications.filter((item) => item.platform === platform).map((item, index) => <article key={item.id} className="social-card" style={{ minHeight: platform === "TIKTOK" ? "32rem" : "25rem" }}><Image src={["/images/story-coast.webp", "/images/route-desert.webp", "/images/story-camp.webp"][index % 3]} alt={locale === "en" ? item.titleEn : item.titleFr} fill sizes="(max-width:760px) 100vw, 33vw" /><div className="social-content"><span className="social-platform">{formatDate(item.publicationDate, locale)} · {locale === "en" ? "Demo" : "Démo"}</span><h3>{locale === "en" ? item.titleEn : item.titleFr}</h3><p>{locale === "en" ? item.descriptionEn : item.descriptionFr}</p>{item.externalUrl ? <a className="text-link" href={item.externalUrl} target="_blank" rel="noreferrer">{locale === "en" ? "Open publication" : "Ouvrir la publication"}<ExternalLink size={15} /></a> : <span style={{ fontSize: ".72rem", color: "rgba(255,255,255,.68)" }}>{locale === "en" ? "Official account link not configured" : "Lien officiel non configuré"}</span>}</div></article>)}</div></div></section>)}</main>;
}
