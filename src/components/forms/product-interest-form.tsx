"use client";

import { useActionState } from "react";
import { FormResultMessage } from "@/components/forms/form-result";
import type { Locale } from "@/lib/i18n";
import { submitProductInterest } from "@/services/submission-actions";

export function ProductInterestForm({ locale, productId }: { locale: Locale; productId: string }) {
  const [state, action, pending] = useActionState(submitProductInterest, undefined);
  return <form action={action} className="form-stack"><input type="hidden" name="locale" value={locale} /><input type="hidden" name="productId" value={productId} /><label className="form-field"><span>{locale === "en" ? "Email address" : "Adresse e-mail"}</span><input className="input" type="email" name="email" autoComplete="email" required /></label><label className="checkbox-row"><input type="checkbox" name="consent" required /><span>{locale === "en" ? "I consent to local storage of this product interest. This is not an order." : "J'autorise l'enregistrement local de cet intérêt. Ceci n'est pas une commande."}</span></label><button className="button button-primary" type="submit" disabled={pending}>{pending ? "…" : locale === "en" ? "Register my interest" : "Manifester mon intérêt"}</button><FormResultMessage result={state} /></form>;
}
