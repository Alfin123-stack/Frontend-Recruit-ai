// Pure helpers for the rich text editor (kept separate so the Tiptap bundle can load lazily)
// Checks whether the rich text content is empty. Empty HTML from Tiptap is still
// "<p></p>", so the tags are stripped before trimming. Used by
// callers for form validation (required) or to check "did HR write
// a message or not" on optional fields.
export function isRichTextEmpty(html: string): boolean {
  return html.replace(/<[^>]*>/g, "").trim().length === 0;
}

function escapeHtml(str: string): string {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Conversion pair for fields that the hook stores as a newline-separated
// string (e.g. "Document A\nDocument B"), not HTML. Used via the
// `deserialize`/`serialize` props on RichTextEditor so HR can edit
// it as a real bullet list, while the data contract with the
// hook/backend stays a plain string as before — no other
// parsing needs to change.
export function linesToListHtml(text: string): string {
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length === 0) return "<ul><li></li></ul>";
  return `<ul>${lines.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}</ul>`;
}

export function listHtmlToLines(html: string): string {
  if (typeof window === "undefined") return html;
  const container = document.createElement("div");
  container.innerHTML = html;

  const items = Array.from(container.querySelectorAll("li"))
    .map((li) => (li.textContent ?? "").trim())
    .filter(Boolean);
  if (items.length > 0) return items.join("\n");

  // Fallback if HR deletes all bullets and leaves only plain
  // paragraphs — still treated as one line per paragraph.
  const paragraphs = Array.from(container.querySelectorAll("p"))
    .map((p) => (p.textContent ?? "").trim())
    .filter(Boolean);
  return paragraphs.join("\n");
}
