"use server";

import { z } from "zod";

const emailSchema = z.string().trim().toLowerCase().email();

export type NewsletterState = { ok: boolean; message: string };

export async function subscribeToNewsletter(
  _prev: NewsletterState | undefined,
  formData: FormData
): Promise<NewsletterState> {
  const parsed = emailSchema.safeParse(formData.get("email"));
  if (!parsed.success) {
    return { ok: false, message: "Enter a valid email address." };
  }

  // No ESP wired up yet for the MVP — this is where a provider call would go.
  return { ok: true, message: "You're on the list. We'll be in touch." };
}
