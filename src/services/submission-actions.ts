"use server";

import { prisma } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { contactSchema, newsletterSchema, partnershipSchema, productInterestSchema } from "@/lib/validation";

export type FormResult = { ok: boolean; message: string; duplicate?: boolean };

function fields(formData: FormData) {
  return Object.fromEntries(formData.entries());
}

function failure(message: string): FormResult {
  return { ok: false, message };
}

export async function submitNewsletter(_previous: FormResult | undefined, formData: FormData): Promise<FormResult> {
  const parsed = newsletterSchema.safeParse(fields(formData));
  if (!parsed.success) return failure(formData.get("locale") === "fr" ? "Vérifiez l'adresse e-mail et le consentement." : "Check the email address and consent.");
  if (!rateLimit(`newsletter:${parsed.data.email}`, 4, 60_000)) return failure(parsed.data.locale === "fr" ? "Trop de tentatives. Réessayez bientôt." : "Too many attempts. Please try again soon.");
  const existing = await prisma.newsletterSubscriber.findUnique({ where: { email: parsed.data.email } });
  if (existing) return { ok: true, duplicate: true, message: parsed.data.locale === "fr" ? "Cette adresse est déjà enregistrée localement." : "This address is already registered locally." };
  await prisma.newsletterSubscriber.create({ data: parsed.data });
  return { ok: true, message: parsed.data.locale === "fr" ? "Merci. Votre inscription est enregistrée localement." : "Thank you. Your subscription is saved locally." };
}

export async function submitContact(_previous: FormResult | undefined, formData: FormData): Promise<FormResult> {
  const parsed = contactSchema.safeParse(fields(formData));
  if (!parsed.success) return failure(formData.get("locale") === "fr" ? "Vérifiez chaque champ et le consentement." : "Check every field and the consent box.");
  if (!rateLimit(`contact:${parsed.data.email}`, 3, 5 * 60_000)) return failure(parsed.data.locale === "fr" ? "Trop de messages. Réessayez plus tard." : "Too many messages. Please try later.");
  await prisma.contactMessage.create({ data: parsed.data });
  return { ok: true, message: parsed.data.locale === "fr" ? "Message enregistré localement. Aucun e-mail automatique n'a été envoyé." : "Message saved locally. No automatic email was sent." };
}

export async function submitPartnership(_previous: FormResult | undefined, formData: FormData): Promise<FormResult> {
  const parsed = partnershipSchema.safeParse(fields(formData));
  if (!parsed.success) return failure(formData.get("locale") === "fr" ? "Vérifiez chaque champ et le consentement." : "Check every field and the consent box.");
  if (!rateLimit(`partner:${parsed.data.email}`, 3, 5 * 60_000)) return failure(parsed.data.locale === "fr" ? "Trop de demandes. Réessayez plus tard." : "Too many requests. Please try later.");
  await prisma.partnershipInquiry.create({ data: parsed.data });
  return { ok: true, message: parsed.data.locale === "fr" ? "Demande enregistrée localement. Aucun e-mail automatique n'a été envoyé." : "Inquiry saved locally. No automatic email was sent." };
}

export async function submitProductInterest(_previous: FormResult | undefined, formData: FormData): Promise<FormResult> {
  const parsed = productInterestSchema.safeParse(fields(formData));
  if (!parsed.success) return failure(formData.get("locale") === "fr" ? "Vérifiez l'adresse e-mail et le consentement." : "Check the email address and consent.");
  if (!rateLimit(`interest:${parsed.data.email}`, 4, 60_000)) return failure(parsed.data.locale === "fr" ? "Trop de tentatives. Réessayez bientôt." : "Too many attempts. Please try again soon.");
  await prisma.productInterest.upsert({ where: { productId_email: { productId: parsed.data.productId, email: parsed.data.email } }, update: {}, create: parsed.data });
  return { ok: true, message: parsed.data.locale === "fr" ? "Votre intérêt est enregistré localement." : "Your interest is saved locally." };
}
