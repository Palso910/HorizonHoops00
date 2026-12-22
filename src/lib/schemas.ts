import { z } from "zod";

export const checkoutSchema = z.object({
  items: z.array(z.object({ sku: z.string().min(3).max(40), qty: z.number().int().min(1).max(10) })).min(1).max(12),
});

export const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(200),
  consent: z.literal(true),
  company: z.string().max(0).optional(), // honeypot : doit rester vide
  source: z.string().max(40).optional(),
});

export const deleteAccountSchema = z.object({ confirm: z.literal("SUPPRIMER") });
