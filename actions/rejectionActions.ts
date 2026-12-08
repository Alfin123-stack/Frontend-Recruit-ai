"use server";

import { sendEmail } from "@/lib/email/gmail";
import { buildRejectionEmailHtml, buildRejectionEmailText } from "@/lib/email/templates/rejection";
import { fetchCustomTemplate, renderCustomTemplate, toPlain } from "@/lib/email/customTemplate";
import { getServerSession } from "@/lib/auth/getServerSession";
import { API } from "@/lib/api";
import type { ActionResult } from "./offerActions";
import { sendRejectionInputSchema, formatZodError } from "@/lib/validators/actionSchemas";

export interface SendRejectionInput {
  applicationId: string;
  candidateName: string;
  candidateEmail: string;
  jobTitle: string;
  companyName: string;
  feedback?: string;
}

export async function sendRejectionAction(
  input: SendRejectionInput,
): Promise<ActionResult> {
  // ── Auth ─────────────────────────────────────────────────────────────────────
  const session = await getServerSession();
  if (!session) return { success: false, error: "Unauthorized" };
  const token = session.access_token;

  // ── Validasi input (Zod) ───────────────────────────────────────────────────
  const parsed = sendRejectionInputSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: `Invalid data: ${formatZodError(parsed.error)}` };
  }

  const { applicationId, candidateName, candidateEmail, jobTitle, companyName, feedback } = parsed.data;

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const dashboardUrl = `${baseUrl}/dashboard/candidate`;

  // ── 1. Send rejection email via Gmail SMTP (Nodemailer) ────────────────────
  // Replaced Resend because the Resend account is still in testing mode (domain
  // not verified) and can only send to the account owner's own email. Gmail
  // SMTP can send to any candidateEmail dynamically.
  // A company-defined template (Profile → Company → Email templates) replaces the built-in design.
  const custom = await fetchCustomTemplate("rejection", token);
  const rendered = custom
    ? renderCustomTemplate(custom, {
        candidate_name: candidateName,
        job_title: jobTitle,
        company_name: companyName,
        feedback: toPlain(feedback),
      })
    : null;

  const emailResult = await sendEmail({
    to: candidateEmail,
    subject: rendered?.subject ?? `Application Update — ${jobTitle} at ${companyName}`,
    html: rendered?.html ?? buildRejectionEmailHtml({ candidateName, jobTitle, companyName, feedback, dashboardUrl }),
    text: rendered?.text ?? buildRejectionEmailText({ candidateName, jobTitle, companyName, feedback, dashboardUrl }),
  });

  if (emailResult.error) {
    console.error("[sendRejectionAction] Gmail SMTP error:", emailResult.error);
    return { success: false, error: "Failed to send email. Please try again." };
  }

  // ── 2. Update application status to "rejected" ──────────────────────────────
  // FIX: the old step "Create in-app notification" (manual POST /api/notifications)
  // HAS BEEN REMOVED from here. The in-app notification for reject
  // is now created by the backend in createEvaluation
  // (evaluationController.js) — triggered BEFORE this action is called, via
  // saveEvaluation() in useEvaluationFlow.handleReject, with the exact same
  // `notes` used as `feedback` here. The backend is now the
  // single source of in-app notifications for reject decisions, so the
  // candidate doesn't receive 2 notifications for 1 HR action.
  //
  // skipStatusNotification: true is STILL kept — notifMap.rejected
  // in updateApplicationStatus (applicationController.js) still exists and
  // would still trigger a SECOND notification if this flag were removed.
  try {
    await fetch(`${API}/api/applications/${applicationId}/status`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: "rejected", skipStatusNotification: true }),
    });
  } catch (err) {
    console.error("[sendRejectionAction] Failed to update status:", err);
  }

  return { success: true, data: undefined };
}