export function PageHero({ eyebrow, title, intro, image }: { eyebrow: string; title: string; intro?: string; image?: string }) {
  return (
    <header className="page-hero" style={image ? { backgroundImage: `linear-gradient(180deg, rgba(16,31,28,.2), rgba(16,31,28,.9)), url(${image})`, backgroundPosition: "center", backgroundSize: "cover" } : undefined}>
      <div className="shell">
        <span className="eyebrow" style={{ color: "var(--golden-ochre)" }}>{eyebrow}</span>
        <h1>{title}</h1>
        {intro && <p style={{ maxWidth: "48rem", margin: "1.3rem 0 0", color: "rgba(255,255,255,.74)", fontSize: "1.1rem" }}>{intro}</p>}
      </div>
    </header>
  );
}
