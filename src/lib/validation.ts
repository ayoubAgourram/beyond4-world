import { z } from "zod";

const consent = z.literal(true, { error: "Consent is required." });
const locale = z.enum(["en", "fr"]);

export const newsletterSchema = z.object({
  email: z.email().max(190).trim().toLowerCase(),
  locale,
  consent: z.preprocess((value) => value === "on" || value === true, consent),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(190).trim().toLowerCase(),
  subject: z.string().trim().min(3).max(160),
  message: z.string().trim().min(10).max(4000),
  locale,
  consent: z.preprocess((value) => value === "on" || value === true, consent),
});

export const partnershipSchema = z.object({
  name: z.string().trim().min(2).max(100),
  company: z.string().trim().min(2).max(160),
  email: z.email().max(190).trim().toLowerCase(),
  partnershipType: z.string().trim().min(2).max(100),
  message: z.string().trim().min(20).max(4000),
  locale,
  consent: z.preprocess((value) => value === "on" || value === true, consent),
});

export const productInterestSchema = z.object({
  productId: z.string().min(1),
  email: z.email().max(190).trim().toLowerCase(),
  locale,
  consent: z.preprocess((value) => value === "on" || value === true, consent),
});
