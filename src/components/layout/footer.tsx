import { Instagram, Mail, Youtube } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { copy } from "@/lib/i18n";
import { BrandMark } from "@/components/layout/brand-mark";

export function Footer({ locale }: { locale: Locale }) {
  const strings = copy[locale];
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <BrandMark locale={locale} />
          <p style={{ color: "rgba(255,255,255,.62)", maxWidth: "28rem", marginTop: "1.4rem" }}>Four lives. Endless horizons.</p>
          <p style={{ color: "rgba(255,255,255,.45)", fontSize: ".75rem" }}>Africa is the destination. The family is the story. Beyond4 is the brand.</p>
        </div>
        <div><h2>Beyond4</h2><div className="footer-links"><Link href={`/${locale}/journey`}>{strings.nav.journey}</Link><Link href={`/${locale}/journal`}>{strings.nav.journal}</Link><Link href={`/${locale}/explore`}>{strings.nav.explore}</Link><Link href={`/${locale}/our-story`}>{strings.nav.story}</Link></div></div>
        <div><h2>{locale === "en" ? "Connect" : "Échanger"}</h2><div className="footer-links"><Link href={`/${locale}/social`}>{strings.social}</Link><Link href={`/${locale}/partners`}>{strings.partners}</Link><Link href={`/${locale}/contact`}>{strings.contact}</Link><Link href={`/${locale}#newsletter`}>{locale === "en" ? "Newsletter" : "Lettre"}</Link></div></div>
        <div><h2>{locale === "en" ? "Follow" : "Suivre"}</h2><div className="footer-links"><Link href={`/${locale}/social`}><Instagram size={16} style={{ display: "inline", marginRight: ".5rem" }} />Instagram</Link><Link href={`/${locale}/social`}><Youtube size={16} style={{ display: "inline", marginRight: ".5rem" }} />YouTube</Link><Link href={`/${locale}/contact`}><Mail size={16} style={{ display: "inline", marginRight: ".5rem" }} />Email</Link></div></div>
      </div>
      <div className="shell footer-bottom"><span>© {new Date().getFullYear()} Beyond4 · {locale === "en" ? "Provisional local MVP" : "MVP local provisoire"}</span><span><Link href={`/${locale}/privacy`}>{strings.privacy}</Link> · <Link href={`/${locale}/terms`}>{strings.terms}</Link> · <Link href={`/${locale === "en" ? "fr" : "en"}`}>{locale === "en" ? "FR" : "EN"}</Link></span></div>
    </footer>
  );
}
