"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { ArticleCard, type ArticleCardData } from "@/components/journal/article-card";
import type { Locale } from "@/lib/i18n";

type JournalArticle = ArticleCardData & { tags: { tag: { slug: string; nameEn: string; nameFr: string } }[] };

export function JournalBrowser({ articles, locale }: { articles: JournalArticle[]; locale: Locale }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [country, setCountry] = useState("");
  const [tag, setTag] = useState("");
  const categories = uniqueFacets(articles.flatMap((item) => item.categories.map(({ category: value }) => ({ value: locale === "en" ? value.nameEn : value.nameFr, label: locale === "en" ? value.nameEn : value.nameFr }))));
  const countries = uniqueFacets(articles.flatMap((item) => item.countries.map(({ country: value }) => ({ value: locale === "en" ? value.nameEn : value.nameFr, label: locale === "en" ? value.nameEn : value.nameFr }))));
  const tags = uniqueFacets(articles.flatMap((item) => item.tags.map(({ tag: value }) => ({ value: value.slug, label: locale === "en" ? value.nameEn : value.nameFr }))));
  const filtered = articles.filter((article) => {
    const haystack = `${article.translation.title} ${article.translation.excerpt} ${article.categories.map((item) => item.category.nameEn).join(" ")} ${article.tags.map((item) => item.tag.nameEn).join(" ")}`.toLowerCase();
    return (!query || haystack.includes(query.toLowerCase()))
      && (!category || article.categories.some((item) => (locale === "en" ? item.category.nameEn : item.category.nameFr) === category))
      && (!country || article.countries.some((item) => (locale === "en" ? item.country.nameEn : item.country.nameFr) === country))
      && (!tag || article.tags.some((item) => item.tag.slug === tag));
  });

  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(16rem,1.4fr) repeat(3,minmax(10rem,1fr))", gap: ".75rem", borderBlock: "1px solid var(--border)", paddingBlock: "1.2rem", marginBottom: "2.5rem" }}>
        <label className="form-field"><span style={{ position: "absolute", overflow: "hidden", width: 1, height: 1 }}>Search</span><span style={{ position: "relative" }}><Search size={17} aria-hidden="true" style={{ position: "absolute", top: "1rem", left: ".9rem" }} /><input className="input" style={{ paddingLeft: "2.6rem" }} value={query} onChange={(event) => setQuery(event.target.value)} placeholder={locale === "en" ? "Search the journal" : "Rechercher dans le journal"} /></span></label>
        <select className="select" value={category} onChange={(event) => setCategory(event.target.value)} aria-label={locale === "en" ? "Category" : "Catégorie"}><option value="">{locale === "en" ? "All categories" : "Toutes catégories"}</option>{categories.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select>
        <select className="select" value={country} onChange={(event) => setCountry(event.target.value)} aria-label={locale === "en" ? "Country" : "Pays"}><option value="">{locale === "en" ? "All countries" : "Tous pays"}</option>{countries.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select>
        <select className="select" value={tag} onChange={(event) => setTag(event.target.value)} aria-label={locale === "en" ? "Tag" : "Étiquette"}><option value="">{locale === "en" ? "All tags" : "Toutes étiquettes"}</option>{tags.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select>
      </div>
      <p aria-live="polite" style={{ color: "var(--muted)", fontSize: ".8rem" }}>{filtered.length} {locale === "en" ? "stories" : "récits"}</p>
      {filtered.length ? <div className="product-grid">{filtered.map((article, index) => <ArticleCard key={article.id} article={article} locale={locale} index={index} />)}</div> : <div className="empty-state">{locale === "en" ? "No published stories match these filters." : "Aucun récit publié ne correspond à ces filtres."}</div>}
    </>
  );
}

function uniqueFacets(items: { value: string; label: string }[]) {
  return [...new Map(items.map((item) => [item.value, item])).values()].sort((a, b) => a.label.localeCompare(b.label));
}
