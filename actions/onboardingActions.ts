"use server";

import { sendEmail } from "@/lib/email/gmail";
import { fetchCustomTemplate, renderCustomTemplate, toPlain } from "@/lib/email/customTemplate";
import { buildOnboardingEmailHtml, buildOnboardingEmailText } from "@/lib/email/templates/onboarding";
import { getServerSession } from "@/lib/auth/getServerSession";
import { API } from "@/lib/api";
import type { ActionResult } from "./offerActions";
// FIX: generateOnboardingPdf was built specifically to be attached to
// this onboarding email (see the header comment in generateOnboardingPdf.ts:
// "to be sent as an email attachment alongside the pre-boarding HTML
// email"), but it was never imported/called here — so the
// PDF was dead code and the candidate only received HTML with no
// Day 1 Info Sheet attachment that can be saved/printed. It's now called the same
// way generateOfferLetterPdf is called in offerActions.ts.
import { generateOnboardingPdf } from "@/lib/pdf/generateOnboardingPdf";
// FIX: the confirmation email ("Welcome aboard 🙌") is now sent TOGETHER
// here, no longer automatically when the candidate clicks Accept (see
// offerResponseActions.ts — the automatic sending was removed from
// there on request). Reason: two emails become one event
// controlled by HR, instead of one automatic + one manual at different times.
import {
  buildOnboardingConfirmationEmailHtml,
  buildOnboardingConfirmationEmailText,
} from "@/lib/email/templates/onboarding-confirmation";
import { sendOnboardingInputSchema, formatZodError } from "@/lib/validators/actionSchemas";

export interface SendOnboardingInput {
  applicationId: string;
  candidateName: string;
  candidateEmail: string;
  jobTitle: string;
  companyName: string;
  startDate: string;
  reportTime?: string;
  location?: string;
  videoCallUrl?: string;
  contactName?: string;
  contactEmail?: string;
  contactPhone?: string;
  documentsNeeded?: string[]; // already split into an array by the hook
  dressCode?: string;
  firstDayAgenda?: string[]; // already split into an array by the hook
  additionalNotes?: string; // free-text catch-all for anything else HR wants to add
}

export async function sendOnboardingEmailAction(
  input: SendOnboardingInput,
): Promise<ActionResult<{ emailId: string }>> {
  // ── Auth ─────────────────────────────────────────────────────────────────────
  const session = await getServerSession();
  if (!session) return { success: false, error: "Unauthorized" };
  const token = session.access_token;

  // ── Validasi input (Zod) ───────────────────────────────────────────────────
  const parsed = sendOnboardingInputSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: `Invalid data: ${formatZodError(parsed.error)}` };
  }

  const {
    applicationId,
    candidateName,
    candidateEmail,
    jobTitle,
    companyName,
    startDate,
    reportTime,
    location,
    videoCallUrl,
    contactName,
    contactEmail,
    contactPhone,
    documentsNeeded,
    dressCode,
    firstDayAgenda,
    additionalNotes,
  } = parsed.data;

  // additionalNotes doesn't have its own slot in the onboarding template —
  // simplest integration is to tack it onto the agenda list as a final
  // note-style line, so it still shows up without needing to touch
  // onboarding.ts's HTML structure. Revisit this if it needs its own
  // styled section later.
  const agendaWithNotes =
    additionalNotes && additionalNotes.trim()
      ? [...(firstDayAgenda ?? []), `Note: ${additionalNotes.trim()}`]
      : firstDayAgenda;

  const emailData = {
    candidateName,
    jobTitle,
    companyName,
    startDate,
    reportTime,
    location,
    videoCallUrl,
    contactName,
    contactEmail,
    contactPhone,
    documentsNeeded,
    dressCode,
    firstDayAgenda: agendaWithNotes,
  };

  // ── 1. Generate the Day 1 Info Sheet PDF ──────────────────────────────────────
  // Non-fatal on failure, same pattern as generateOfferLetterPdf in
  // offerActions.ts: the email still sends without an attachment rather
  // than blocking the whole onboarding email over a PDF render error.
  let onboardingPdfBuffer: Buffer | null = null;
  try {
    onboardingPdfBuffer = await generateOnboardingPdf(emailData);
  } catch (err) {
    console.error("[sendOnboardingEmailAction] Failed to generate onboarding PDF:", err);
  }

  // ── 2. Send the onboarding email ──────────────────────────────────────────────
  const custom = await fetchCustomTemplate("onboarding", token);
  const rendered = custom
    ? renderCustomTemplate(custom, {
        candidate_name: candidateName,
        job_title: jobTitle,
        company_name: companyName,
        start_date: String(startDate ?? ""),
        notes: toPlain(additionalNotes),
      })
    : null;

  const emailResult = await sendEmail({
    to: candidateEmail,
    subject: rendered?.subject ?? `Getting ready for Day 1 — ${jobTitle} at ${companyName}`,
    html: rendered?.html ?? buildOnboardingEmailHtml(emailData),
    text: rendered?.text ?? buildOnboardingEmailText(emailData),
    attachments: onboardingPdfBuffer
      ? [
          {
            filename: `Day1_Info_Sheet_${candidateName.replace(/\s+/g, "_")}.pdf`,
            content: onboardingPdfBuffer,
            contentType: "application/pdf",
          },
        ]
      : undefined,
  });

  if (emailResult.error) {
    console.error("[sendOnboardingEmailAction] Gmail SMTP error:", emailResult.error);
    return { success: false, error: "Failed to send email. Please try again." };
  }

  // ── 3. Send the "Welcome aboard" confirmation email, together with the
  //      onboarding email above ──────────────────────────────────────────────
  // Deliberately NON-BLOCKING: the main onboarding email was already sent
  // above, so a failure here (SMTP hiccup, etc.) must not make the
  // whole HR action fail — just log it for follow-up.
  try {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
    const dashboardUrl = `${baseUrl}/dashboard/candidate`;
    const confirmationData = { candidateName, jobTitle, companyName, startDate, dashboardUrl };

    await sendEmail({
      to: candidateEmail,
      subject: `Welcome aboard — ${jobTitle} at ${companyName}`,
      html: buildOnboardingConfirmationEmailHtml(confirmationData),
      text: buildOnboardingConfirmationEmailText(confirmationData),
    });
  } catch (err) {
    console.error("[sendOnboardingEmailAction] Failed to send confirmation email:", err);
  }

  // ── 4. Mark onboarding email as sent (so the button flips + no dupes) ─────────
  // The backend endpoint PUT /api/applications/:id/onboarding-sent is now ALSO
  // responsible for creating the in-app notifications — both to the candidate
  // ("Congratulations, You’re Onboard! 🎊") and to HR themselves ("Onboarding
  // Email Terkirim 📋") — see updateOnboardingSent in
  // applicationController.js. The manual notification via POST /api/notifications
  // that used to be here was DELIBERATELY REMOVED so the candidate doesn't
  // receive 2 notifications for the same HR action. The backend is now the
  // only source of notifications for this event.
  try {
    const markRes = await fetch(`${API}/api/applications/${applicationId}/onboarding-sent`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ onboarding_sent: true }),
    });
    if (!markRes.ok) {
      const err = await markRes.json().catch(() => ({}));
      console.error("[sendOnboardingEmailAction] onboarding-sent API returned error:", err);
    }
  } catch (err) {
    // Non-critical — email already sent. Log so HR/dev knows the flag
    // (dan notifikasinya) might be stale until fixed.
    console.error("[sendOnboardingEmailAction] Failed to mark onboarding_sent:", err);
  }

  return { success: true, data: { emailId: emailResult.data?.id ?? "" } };
}