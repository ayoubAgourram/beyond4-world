"use client";

import { useActionState } from "react";
import { FormResultMessage } from "@/components/forms/form-result";
import type { Locale } from "@/lib/i18n";
import { submitNewsletter } from "@/services/submission-actions";

export function NewsletterForm({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const [state, action, pending] = useActionState(submitNewsletter, undefined);
  return <form action={action} className="form-stack"><input type="hidden" name="locale" value={locale} /><div className={compact ? "form-inline" : "form-field"}><label className="form-field"><span>{locale === "en" ? "Email address" : "Adresse e-mail"}</span><input className="input" type="email" name="email" autoComplete="email" required placeholder={locale === "en" ? "you@example.com" : "vous@exemple.fr"} /></label>{compact && <button className="button button-primary" type="submit" disabled={pending}>{pending ? "…" : locale === "en" ? "Subscribe" : "S'abonner"}</button>}</div><label className="checkbox-row"><input type="checkbox" name="consent" required /><span>{locale === "en" ? "I consent to Beyond4 storing this address in the local MVP. No confirmation email will be sent." : "J'autorise Beyond4 à enregistrer cette adresse dans le MVP local. Aucun e-mail de confirmation ne sera envoyé."}</span></label>{!compact && <button className="button button-primary" type="submit" disabled={pending}>{pending ? "…" : locale === "en" ? "Join the newsletter" : "Rejoindre la lettre"}</button>}<FormResultMessage result={state} /></form>;
}
