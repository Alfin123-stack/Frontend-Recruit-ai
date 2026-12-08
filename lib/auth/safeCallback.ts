// Tujuan redirect setelah login yang BOLEH dipakai. Daftar putih (bukan "path apa saja") agar parameter
// ?callbackUrl= tidak bisa dipakai untuk membelokkan user ke halaman lain / open redirect.
const ALLOWED_CALLBACKS = ["/analyze"];

export function safeCallback(raw: string | null | undefined): string | null {
  if (!raw) return null;
  return ALLOWED_CALLBACKS.includes(raw) ? raw : null;
}
