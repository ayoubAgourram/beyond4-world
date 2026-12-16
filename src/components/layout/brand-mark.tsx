import Link from "next/link";
import type { Locale } from "@/lib/i18n";

export function BrandMark({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  return (
    <Link href={`/${locale}`} className="brand-mark" aria-label="Beyond4 home">
      <span>{compact ? "B" : "Beyond"}</span><strong>4</strong>
    </Link>
  );
}
