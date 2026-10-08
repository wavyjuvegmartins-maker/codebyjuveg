"use server";

import { contactSchema } from "@/lib/contact-schema";
import { site } from "@/lib/site";

export type ContactResult = { ok: true } | { ok: false; error: string };

// Sends the message through Resend's HTTP API. Needs RESEND_API_KEY and
// CONTACT_TO_EMAIL (see .env.example); until they're set the form says so
// instead of pretending to send.
export async function sendMessage(input: unknown): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Some fields need fixing. Check them and send again." };
  }
  const { name, email, message, company } = parsed.data;
  if (company) return { ok: true }; // spam bot: drop it quietly

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    return { ok: false, error: `The form isn't connected yet. Email ${site.email} instead.` };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `New message from ${name}`,
      text: `${message}\n\n${name} <${email}>`,
    }),
  });

  if (!res.ok) {
    return { ok: false, error: `The message didn't go through. Email ${site.email} instead.` };
  }
  return { ok: true };
}
