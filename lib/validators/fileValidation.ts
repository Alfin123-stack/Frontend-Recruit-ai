// Validate the CV file on the client BEFORE it is processed (PDF parsing & text
// extraction are heavy, so it is better to fail fast before the browser wastes time/memory on
// a file that is clearly wrong).
//
// NOTE: this is client-side validation for UX (quick feedback to the
// user), NOT the only security layer. The real defense is in the
// backend: /api/ai/analyze limits the length of text it accepts (max
// 15,000 characters) and is rate-limited -- so even if this client validation is
// bypassed (e.g. calling directly without the UI), the backend stays safe.

export const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB, matches the UI copy "Max. 5MB"

export interface FileValidationResult {
  valid: boolean;
  error?: string;
}

export function validateCvFile(file: File): FileValidationResult {
  const looksLikePdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");

  if (!looksLikePdf) {
    return { valid: false, error: "The file must be a PDF." };
  }

  if (file.size === 0) {
    return { valid: false, error: "The file is empty. Please choose another file." };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
    return { valid: false, error: `Ukuran file ${sizeMb}MB, maksimal 5MB.` };
  }

  return { valid: true };
}
