import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductInterestForm } from "@/components/forms/product-interest-form";
import { isLocale } from "@/lib/i18n";
import { getProduct, getProducts } from "@/services/public-content";

type ProductPageProps = { params: Promise<{ locale: string; "product-slug": string }> };

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { locale, "product-slug": slug } = await params;
  const product = await getProduct(slug);
  if (!isLocale(locale) || !product) return {};
  return { title: locale === "en" ? product.nameEn : product.nameFr, description: locale === "en" ? product.shortDescriptionEn : product.shortDescriptionFr };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { locale, "product-slug": slug } = await params;
  if (!isLocale(locale)) notFound();
  const product = await getProduct(slug);
  if (!product) notFound();
  const related = (await getProducts(6)).filter((item) => item.id !== product.id).slice(0, 3);
  const colors = JSON.parse(product.availableColors) as string[];
  const sizes = JSON.parse(product.availableSizes) as string[];
  return <main id="main-content" style={{ paddingTop: "8rem" }}><div className="shell editorial-grid" style={{ gridTemplateColumns: "minmax(0,1fr) minmax(20rem,.72fr)", paddingBottom: "5rem" }}><div style={{ position: "relative", minHeight: "42rem", overflow: "hidden", background: "#d9c29c" }}><Image src="/images/route-desert.webp" alt={locale === "en" ? product.nameEn : product.nameFr} fill priority sizes="60vw" style={{ objectFit: "cover", opacity: .8, mixBlendMode: "multiply" }} /><span style={{ position: "absolute", left: "1.25rem", top: "1.25rem", background: "var(--warm-ivory)", padding: ".4rem .65rem", fontSize: ".67rem", fontWeight: 800, letterSpacing: ".08em", textTransform: "uppercase" }}>{locale === "en" ? "Concept image" : "Visuel conceptuel"}</span></div><div style={{ alignSelf: "center" }}><Link href={`/${locale}/shop`} className="text-link">← {locale === "en" ? "All products" : "Tous les produits"}</Link><span className="product-status" style={{ marginTop: "2rem" }}>{product.availability.replaceAll("_", " ")}</span><h1 style={{ fontSize: "clamp(2.8rem,5vw,5rem)", margin: "1rem 0" }}>{locale === "en" ? product.nameEn : product.nameFr}</h1><p className="lede">{locale === "en" ? product.descriptionEn : product.descriptionFr}</p>{product.priceCents && <p style={{ fontFamily: "var(--serif)", fontSize: "1.7rem", marginTop: "1rem" }}>{new Intl.NumberFormat(locale, { style: "currency", currency: product.currency }).format(product.priceCents / 100)} <span style={{ color: "var(--muted)", fontFamily: "var(--sans)", fontSize: ".75rem" }}>{locale === "en" ? "indicative concept price" : "prix conceptuel indicatif"}</span></p>}{colors.length > 0 && <div style={{ marginBlock: "1.5rem" }}><strong>{locale === "en" ? "Concept colors" : "Couleurs conceptuelles"}</strong><p style={{ color: "var(--muted)" }}>{colors.join(" · ")}</p></div>}{sizes.length > 0 && <p><strong>{locale === "en" ? "Concept sizes" : "Tailles conceptuelles"}:</strong> {sizes.join(" · ")}</p>}<div style={{ borderTop: "1px solid var(--border)", paddingTop: "1.5rem", marginTop: "2rem" }}><h2 style={{ fontSize: "1.8rem" }}>{locale === "en" ? "Register interest" : "Manifester mon intérêt"}</h2><ProductInterestForm locale={locale} productId={product.id} /><p style={{ color: "var(--muted)", fontSize: ".72rem", marginTop: "1rem" }}>{locale === "en" ? "This form stores an interest signal only. It is not a purchase, reservation or checkout." : "Ce formulaire enregistre uniquement un intérêt. Ce n'est ni un achat, ni une réservation, ni un paiement."}</p></div></div></div>{related.length > 0 && <section className="section" style={{ background: "#e9e1d2" }}><div className="shell"><h2 className="section-title">{locale === "en" ? "More concepts" : "Plus de concepts"}</h2><div className="country-grid">{related.map((item) => <Link key={item.id} href={`/${locale}/shop/${item.slug}`} className="product-card"><h3>{locale === "en" ? item.nameEn : item.nameFr}</h3><p>{locale === "en" ? item.shortDescriptionEn : item.shortDescriptionFr}</p></Link>)}</div></div></section>}</main>;
}
