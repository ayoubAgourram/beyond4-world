export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export const copy = {
  en: {
    nav: { home: "Home", journey: "Journey", journal: "Journal", explore: "Explore", story: "Our Story", shop: "Shop" },
    follow: "Follow Our Journey",
    social: "Social",
    contact: "Contact",
    partners: "Partners",
    privacy: "Privacy",
    terms: "Terms",
    search: "Search",
    readMore: "Read the story",
    viewAll: "View all",
    comingSoon: "Coming soon",
    provisional: "Provisional itinerary",
    demo: "Demonstration content",
  },
  fr: {
    nav: { home: "Accueil", journey: "L'Expédition", journal: "Journal", explore: "Explorer", story: "Notre histoire", shop: "Boutique" },
    follow: "Suivre l'expédition",
    social: "Social",
    contact: "Contact",
    partners: "Partenaires",
    privacy: "Confidentialité",
    terms: "Conditions",
    search: "Rechercher",
    readMore: "Lire l'histoire",
    viewAll: "Tout voir",
    comingSoon: "Bientôt disponible",
    provisional: "Itinéraire provisoire",
    demo: "Contenu de démonstration",
  },
} as const;

export function localized<T extends { locale: string }>(items: T[], locale: Locale) {
  return items.find((item) => item.locale === locale) ?? items.find((item) => item.locale === "en") ?? items[0];
}

export function formatDate(value: Date | string, locale: Locale) {
  return new Intl.DateTimeFormat(locale, { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(value));
}
