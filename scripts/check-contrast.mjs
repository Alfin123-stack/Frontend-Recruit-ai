// Memeriksa kontras (WCAG) pasangan teks/latar yang dipakai halaman auth, langsung dari token di app/globals.css.
// Jalankan: npm run check:contrast   (tanpa dependensi; gagal dengan exit code 1 bila ada pasangan di bawah batas)
import fs from "node:fs";

const css = fs.readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
const block = (sel) => {
  const i = css.indexOf(`${sel} {`);
  if (i < 0) throw new Error(`Blok ${sel} tidak ditemukan di globals.css`);
  return css.slice(i, css.indexOf("\n}", i));
};
const tokens = (b) => Object.fromEntries([...b.matchAll(/--c-([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})\b/g)].map((m) => [m[1], m[2]]));
const light = tokens(block(":root"));
const dark = { ...light, ...tokens(block('[data-theme="dark"]')) };

const lum = (h) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

// [token teks, token latar (nama setelah "--c-"), minimum, keterangan]; 4.5 = teks biasa, 3 = ikon / teks besar
const PAIRS = [
  ["onpri", "pri", 4.5, "Tombol utama (Sign In, Next) dan inisial avatar"],
  ["ink", "surface", 4.5, "Teks utama di kartu"],
  ["ink2", "canvas", 4.5, "Tombol Google"],
  ["ink2", "soft", 4.5, "Teks panel kiri"],
  ["muted", "soft", 4.5, "Teks sekunder panel kiri"],
  ["muted", "surface", 4.5, "Label form, badge keamanan, kartu contoh"],
  ["muted2", "canvas", 4.5, "Placeholder input"],
  ["muted2", "surface", 4.5, "Divider, hint"],
  ["pri", "surface", 4.5, "Link (Forgot password, Sign up)"],
  ["pri", "soft", 3, "Aksen judul panel kiri"],
  ["bad", "surface", 4.5, "Pesan error"],
  ["ok", "surface", 3, "Ikon badge: SSL"],
  ["info", "surface", 3, "Ikon badge: PDPA"],
  ["warn", "surface", 3, "Ikon badge: Secure Data"],
];

let failed = 0;
for (const [name, t] of [["terang", light], ["gelap", dark]]) {
  for (const [fg, bg, min, label] of PAIRS) {
    if (!t[fg] || !t[bg]) throw new Error(`Token --c-${!t[fg] ? fg : bg} tidak ada di globals.css`);
    const r = ratio(t[fg], t[bg]);
    const ok = r >= min;
    if (!ok) failed += 1;
    console.log(`${ok ? "OK   " : "GAGAL"} ${name.padEnd(6)} ${r.toFixed(2).padStart(5)} (min ${min})  ${fg} di atas ${bg}: ${label}`);
  }
}
console.log(failed ? `\n${failed} pasangan di bawah batas.` : "\nSemua pasangan memenuhi batas kontras.");
process.exit(failed ? 1 : 0);
