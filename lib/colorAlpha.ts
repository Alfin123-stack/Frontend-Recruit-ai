/**
 * Menambah transparansi pada warna, baik hex (#RRGGBB) maupun variabel tema (var(--x)).
 * hexAlpha: dua digit hex seperti "22" (≈13%).
 */
export function withAlpha(color: string | undefined, hexAlpha: string): string {
  if (!color) return "transparent";
  if (/^#[0-9a-f]{6}$/i.test(color)) return color + hexAlpha;
  const pct = Math.round((parseInt(hexAlpha, 16) / 255) * 100);
  return `color-mix(in srgb, ${color} ${pct}%, transparent)`;
}
