import { z } from "zod";

// Zod schemas for validating Server Action input in actions/*.ts.
//
// WHY THIS IS NEEDED: Next.js Server Actions are essentially HTTP
// endpoints too (Next.js generates a hidden POST route for each action) --
// they can be called directly, bypassing the form UI, if someone knows/guesses
// the action ID. The Express backend is already validated with Zod; Server Actions
// previously were NOT, so this closes that gap.

export const sendOfferInputSchema = z.object({
  applicationId: z.string().uuid("applicationId must be a valid UUID"),
  candidateName: z.string().trim().min(1, "candidateName is required").max(200),
  candidateEmail: z.string().trim().email("Invalid candidateEmail"),
  jobTitle: z.string().trim().max(200), // empty string allowed -- there's a "this position" fallback in offerActions.ts
  companyName: z.string().trim().max(200), // empty string allowed -- there's a "the company" fallback in offerActions.ts
  salary: z.string().trim().max(100),
  startDate: z.string().trim().max(100),
  notes: z.string().trim().max(2000).optional(),
  expiryDays: z.number().int().min(1).max(90).optional(),
  workingHours: z.string().trim().max(100).optional(),
  contractType: z.string().trim().max(100).optional(),
  reportingManager: z.string().trim().max(200).optional(),
  benefits: z.array(z.string().trim().max(200)).max(50).optional(),
});

export const sendRejectionInputSchema = z.object({
  applicationId: z.string().uuid("applicationId must be a valid UUID"),
  candidateName: z.string().trim().min(1, "candidateName is required").max(200),
  candidateEmail: z.string().trim().email("Invalid candidateEmail"),
  jobTitle: z.string().trim().max(200),
  companyName: z.string().trim().max(200),
  feedback: z.string().trim().max(3000).optional(),
});

export const sendOnboardingInputSchema = z.object({
  applicationId: z.string().uuid("applicationId must be a valid UUID"),
  candidateName: z.string().trim().min(1, "candidateName is required").max(200),
  candidateEmail: z.string().trim().email("Invalid candidateEmail"),
  jobTitle: z.string().trim().max(200),
  companyName: z.string().trim().max(200),
  startDate: z.string().trim().max(100),
  reportTime: z.string().trim().max(100).optional(),
  location: z.string().trim().max(300).optional(),
  // The video-call field may be empty ("") from the form -- z.literal("") allows that,
  // but if filled in it must be a valid URL.
  videoCallUrl: z.union([z.literal(""), z.string().trim().url("videoCallUrl must be a valid URL")]).optional(),
  contactName: z.string().trim().max(200).optional(),
  contactEmail: z.union([z.literal(""), z.string().trim().email()]).optional(),
  contactPhone: z.string().trim().max(50).optional(),
  documentsNeeded: z.array(z.string().trim().max(200)).max(50).optional(),
  dressCode: z.string().trim().max(200).optional(),
  firstDayAgenda: z.array(z.string().trim().max(300)).max(50).optional(),
  additionalNotes: z.string().trim().max(2000).optional(),
});

export const respondToOfferInputSchema = z.object({
  applicationId: z.string().uuid("applicationId must be a valid UUID"),
  token: z.string().min(1, "token is required"),
  offerStatus: z.enum(["accepted", "declined"]),
});

/** Formats Zod error messages into one concise string, used consistently across all actions. */
export function formatZodError(error: z.ZodError): string {
  return error.issues.map((issue) => issue.message).join(", ");
}
