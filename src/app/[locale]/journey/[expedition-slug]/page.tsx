import { notFound, redirect } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { getExpedition } from "@/services/public-content";

type ExpeditionPageProps = { params: Promise<{ locale: string; "expedition-slug": string }> };

export default async function ExpeditionPage({ params }: ExpeditionPageProps) {
  const { locale, "expedition-slug": slug } = await params;
  if (!isLocale(locale)) notFound();
  const expedition = await getExpedition();
  if (!expedition || expedition.slug !== slug) notFound();
  redirect(`/${locale}/journey`);
}
