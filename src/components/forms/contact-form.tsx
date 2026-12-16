"use client";

import { useActionState } from "react";
import { FormResultMessage } from "@/components/forms/form-result";
import type { Locale } from "@/lib/i18n";
import { submitContact } from "@/services/submission-actions";

export function ContactForm({ locale }: { locale: Locale }) {
  const [state, action, pending] = useActionState(submitContact, undefined);
  return <form action={action} className="admin-form"><input type="hidden" name="locale" value={locale} /><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}><label className="form-field"><span>{locale === "en" ? "Name" : "Nom"}</span><input className="input" name="name" autoComplete="name" minLength={2} required /></label><label className="form-field"><span>{locale === "en" ? "Email" : "E-mail"}</span><input className="input" type="email" name="email" autoComplete="email" required /></label></div><label className="form-field"><span>{locale === "en" ? "Subject" : "Sujet"}</span><input className="input" name="subject" minLength={3} required /></label><label className="form-field"><span>{locale === "en" ? "Message" : "Message"}</span><textarea className="textarea" name="message" minLength={10} maxLength={4000} required /></label><label className="checkbox-row"><input type="checkbox" name="consent" required /><span>{locale === "en" ? "I consent to Beyond4 storing this message locally for review." : "J'autorise Beyond4 à enregistrer ce message localement pour examen."}</span></label><button className="button button-primary" type="submit" disabled={pending}>{pending ? "…" : locale === "en" ? "Send message" : "Envoyer le message"}</button><FormResultMessage result={state} /></form>;
}
