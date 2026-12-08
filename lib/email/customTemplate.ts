// Company-defined email templates (edited in Profile → Company). Used by the server actions in place of the
// built-in design when a custom template exists; attachments (PDFs) are unaffected.
const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export type CustomTemplate = { subject: string; body: string };
export type TemplateType = "offer" | "rejection" | "onboarding";

export async function fetchCustomTemplate(type: TemplateType, token: string): Promise<CustomTemplate | null> {
  try {
    const res = await fetch(`${API}/api/email-templates/${type}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) return null; // 404 = no custom template -> built-in design
    const t = (await res.json()) as CustomTemplate;
    return t?.subject && t?.body ? t : null;
  } catch {
    return null;
  }
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** Rich-text values (e.g. notes) become plain text before they are placed in a template. */
export const toPlain = (v?: string | null) =>
  String(v ?? "")
    .replace(/<\/(p|div|li|h[1-6])>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();

const fill = (tpl: string, vars: Record<string, string | undefined>, esc: (s: string) => string) =>
  tpl.replace(/{{\s*([a-z_]+)\s*}}/g, (_, k: string) => esc(vars[k] ?? ""));

export function renderCustomTemplate(t: CustomTemplate, vars: Record<string, string | undefined>) {
  // Subject goes into a mail header: never allow line breaks.
  const subject = fill(t.subject, vars, (s) => s).replace(/[\r\n]+/g, " ").trim();
  const text = fill(t.body, vars, (s) => s);

  // HTML: escape values, then turn bare http(s) URLs into links and newlines into paragraphs/breaks.
  const escaped = fill(t.body, vars, escapeHtml);
  const linked = escaped.replace(
    /\bhttps?:\/\/[^\s<]+/g,
    (u) => `<a href="${u}" style="color:#0E5C52;font-weight:600;">${u}</a>`,
  );
  const paragraphs = linked
    .split(/\n{2,}/)
    .map((p) => `<p style="margin:0 0 16px;line-height:1.6;">${p.replace(/\n/g, "<br />")}</p>`)
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:0;background:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#10211e;">
  <div style="max-width:560px;margin:0 auto;padding:32px 16px;">
    <div style="margin-bottom:24px;"><span style="color:#0E5C52;font-size:12px;font-weight:700;letter-spacing:0.08em;">RECRUITAI</span></div>
    ${paragraphs}
  </div>
</body></html>`;

  return { subject, html, text };
}
