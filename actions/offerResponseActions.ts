"use server";

import { API } from "@/lib/api";
import { respondToOfferInputSchema, formatZodError } from "@/lib/validators/actionSchemas";

import type { ActionResult } from "./offerActions";

// Called from OfferResponseClient's Accept/Decline buttons — i.e. only when
// the candidate has explicitly clicked something inside the app, not when
// the confirmation page is merely loaded/GET'd. This is what keeps the
// mutation safe from email security scanners / link-preview bots that
// auto-follow links in emails (they only ever trigger a GET page load,
// never a click on this button).
//
// FIX: previously also auto-sent the "Welcome aboard" onboarding
// FIX: previously also auto-sent the "Welcome aboard" onboarding
// confirmation email right here whenever offerStatus === "accepted". That was
// removed on request — the confirmation email is now NOT sent
// automatically on Accept, but combined and sent together with the regular
// onboarding email when HR clicks "Send Onboarding Email" (see
// sendOnboardingEmailAction in onboardingActions.ts). This function now
// purely just updates offer_status and no longer sends any email.
export async function respondToOfferAction(
  applicationId: string,
  token: string,
  offerStatus: "accepted" | "declined",
): Promise<ActionResult> {
  // ── Input validation (Zod) ───────────────────────────────────────────────────
  // FIX (security): this page is PUBLIC (accessed without login via an email
  // link), so input validation here matters even more than in
  // other actions that are at least protected by getServerSession().
  const parsed = respondToOfferInputSchema.safeParse({ applicationId, token, offerStatus });
  if (!parsed.success) {
    return { success: false, error: formatZodError(parsed.error) };
  }

  try {
    const res = await fetch(`${API}/api/applications/${parsed.data.applicationId}/offer`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      // No Bearer token here on purpose — the candidate clicking this link
      // from their email isn't necessarily logged in. The signed `token`
      // (HMAC, scoped to this applicationId + expiry) is what the backend's
      // offerAuthMiddleware verifies instead.
      body: JSON.stringify({ offer_status: parsed.data.offerStatus, token: parsed.data.token }),
      cache: "no-store",
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}) as { error?: string });
      return {
        success: false,
        error: err.error || "Something went wrong. Please try again.",
      };
    }

    return { success: true, data: undefined };
  } catch (err) {
    console.error("[respondToOfferAction] failed:", err);
    return {
      success: false,
      error: "We couldn't reach the server. Please try again in a moment.",
    };
  }
}