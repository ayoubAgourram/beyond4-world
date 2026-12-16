import { Camera, CarFront, Handshake, TentTree } from "lucide-react";
import { notFound } from "next/navigation";
import { PartnershipForm } from "@/components/forms/partnership-form";
import { PageHero } from "@/components/layout/page-hero";
import { isLocale } from "@/lib/i18n";

type PartnersPageProps = { params: Promise<{ locale: string }> };

export default async function PartnersPage({ params }: PartnersPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const en = locale === "en";
  const formats = [
    [Camera, en ? "Editorial stories" : "Récits éditoriaux", en ? "Long-form and short-form field content shaped around useful human stories." : "Contenus longs et courts autour de récits humains utiles."],
    [CarFront, en ? "Vehicle & mobility" : "Véhicule & mobilité", en ? "Responsible vehicle, safety, service and mobility collaborations." : "Collaborations responsables autour du véhicule, de la sécurité et de la mobilité."],
    [TentTree, en ? "Outdoor & camping" : "Outdoor & camping", en ? "Equipment testing informed by real family needs and transparent boundaries." : "Tests d'équipement guidés par des besoins familiaux réels et des limites transparentes."],
    [Handshake, en ? "Brand partnerships" : "Partenariats de marque", en ? "Campaigns that respect local communities, children, safety and editorial credibility." : "Campagnes respectueuses des communautés, enfants, sécurité et crédibilité éditoriale."],
  ] as const;
  return <main id="main-content"><PageHero eyebrow={en ? "Work with Beyond4" : "Travailler avec Beyond4"} title={en ? "Let's Go Beyond Together." : "Allons plus loin ensemble."} intro={en ? "A premium family adventure platform preparing thoughtful partnerships across travel, automotive, camping, outdoor and technology." : "Une plateforme premium d'aventure familiale préparant des partenariats réfléchis dans le voyage, l'automobile, le camping, l'outdoor et la technologie."} image="/images/hero-expedition.webp" /><section className="section shell"><div style={{ maxWidth: "58rem", marginBottom: "3rem" }}><h2 className="section-title">{en ? "Partnership with clear boundaries." : "Des partenariats aux limites claires."}</h2><p className="lede">{en ? "No audience figures or sponsors are invented here. Every future collaboration must disclose the commercial relationship, protect the children's privacy and preserve the family's ability to decline unsafe or inauthentic requests." : "Aucun chiffre d'audience ni sponsor n'est inventé. Toute collaboration devra déclarer la relation commerciale, protéger la vie privée des enfants et préserver la liberté familiale de refuser une demande dangereuse ou inauthentique."}</p></div><div className="admin-grid">{formats.map(([Icon, title, description]) => <div key={title} className="admin-panel" style={{ marginTop: 0 }}><Icon size={26} color="var(--sunset-terracotta)" /><h3 style={{ marginTop: "1rem", fontSize: "1.5rem" }}>{title}</h3><p style={{ color: "var(--muted)" }}>{description}</p></div>)}</div></section><section className="section" style={{ background: "#e9e1d2" }}><div className="shell newsletter-layout"><div><span className="eyebrow">{en ? "Start a conversation" : "Commençons une conversation"}</span><h2 className="section-title">{en ? "Tell us what good collaboration looks like." : "Expliquez-nous une collaboration utile."}</h2><p className="lede">{en ? "Submissions are stored only in the local SQLite database for this MVP." : "Les demandes sont enregistrées uniquement dans la base SQLite locale de ce MVP."}</p></div><PartnershipForm locale={locale} /></div></section></main>;
}
