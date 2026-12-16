import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { isLocale } from "@/lib/i18n";
import { getProducts } from "@/services/public-content";

type ShopPageProps = { params: Promise<{ locale: string }> };

export default async function ShopPage({ params }: ShopPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const products = await getProducts();
  return <main id="main-content"><PageHero eyebrow={locale === "en" ? "Beyond4 field collection" : "Collection terrain Beyond4"} title={locale === "en" ? "Made for the journey." : "Pensé pour le voyage."} intro={locale === "en" ? "Six early merchandise concepts. No payment is processed and no item is represented as available until launch decisions are confirmed." : "Six concepts de produits. Aucun paiement n'est traité et aucun article n'est présenté comme disponible avant confirmation du lancement."} image="/images/story-camp.webp" /><section className="section shell"><div className="product-grid">{products.map((product, index) => <Link key={product.id} href={`/${locale}/shop/${product.slug}`} className="product-card"><div className="product-image" style={{ background: ["#d9c29c", "#193b35", "#c66b42"][index % 3] }}><Image src={["/images/route-desert.webp", "/images/story-camp.webp", "/images/story-coast.webp"][index % 3]} alt={locale === "en" ? product.nameEn : product.nameFr} width={800} height={1000} style={{ opacity: .78, mixBlendMode: index % 3 === 1 ? "screen" : "multiply" }} /></div><div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}><span className="product-status">{product.availability.replaceAll("_", " ")}</span><span style={{ color: "var(--muted)", fontSize: ".75rem" }}>{product.priceCents ? new Intl.NumberFormat(locale, { style: "currency", currency: product.currency }).format(product.priceCents / 100) : ""}</span></div><h3>{locale === "en" ? product.nameEn : product.nameFr}</h3><p style={{ color: "var(--muted)" }}>{locale === "en" ? product.shortDescriptionEn : product.shortDescriptionFr}</p>{product.isDemo && <p style={{ color: "var(--sunset-terracotta)", fontSize: ".68rem", fontWeight: 800, letterSpacing: ".08em", textTransform: "uppercase" }}>{locale === "en" ? "Demonstration concept" : "Concept de démonstration"}</p>}</Link>)}</div></section></main>;
}
