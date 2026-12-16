"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { copy, locales } from "@/lib/i18n";
import { BrandMark } from "@/components/layout/brand-mark";

const navKeys = ["home", "journey", "journal", "explore", "story", "shop"] as const;
const hrefs = ["", "/journey", "/journal", "/explore", "/our-story", "/shop"];

export function Header({ locale, solid = false }: { locale: Locale; solid?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const strings = copy[locale];
  const isHome = pathname === `/${locale}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const switchPath = (nextLocale: Locale) => pathname.replace(/^\/(en|fr)/, `/${nextLocale}`);

  return (
    <header className={`site-header ${solid || scrolled || !isHome ? "is-scrolled is-solid" : ""}`}>
      <div className="shell header-inner">
        <BrandMark locale={locale} />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navKeys.map((key, index) => (
            <Link key={key} href={`/${locale}${hrefs[index]}`} aria-current={pathname === `/${locale}${hrefs[index]}` ? "page" : undefined}>
              {strings.nav[key]}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link href={`/${locale}/journey`} className="button button-primary">{strings.follow}</Link>
          <div className="locale-switch" aria-label="Language">
            {locales.map((item, index) => (
              <span key={item}>
                {index > 0 && <span aria-hidden="true">/</span>}
                <Link href={switchPath(item)} hrefLang={item} aria-current={item === locale ? "page" : undefined}>{item.toUpperCase()}</Link>
              </span>
            ))}
          </div>
          <button type="button" className="mobile-toggle" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-navigation" className="mobile-panel" aria-label="Mobile navigation">
          {navKeys.map((key, index) => <Link key={key} href={`/${locale}${hrefs[index]}`} onClick={() => setOpen(false)}>{strings.nav[key]}</Link>)}
          <Link href={`/${locale}/social`} onClick={() => setOpen(false)}>{strings.social}</Link>
          <Link href={`/${locale}/contact`} onClick={() => setOpen(false)}>{strings.contact}</Link>
        </nav>
      )}
    </header>
  );
}
