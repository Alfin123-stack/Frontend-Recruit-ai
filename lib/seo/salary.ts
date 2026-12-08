// Best-effort parser that turns a free-text salary ("Rp 8-12 jt / month", "$50k - $70k per year")
// into schema.org MonetaryAmount. Returns null when currency or numbers cannot be determined,
// so we never publish invented salary data to search engines.

export type BaseSalaryLd = {
  "@type": "MonetaryAmount";
  currency: string;
  value: {
    "@type": "QuantitativeValue";
    minValue?: number;
    maxValue?: number;
    value?: number;
    unitText: "HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR";
  };
};

const CURRENCIES: [RegExp, string][] = [
  [/\b(rp|idr|rupiah)\b|rp\./i, "IDR"],
  [/\busd\b|us\$|\$/i, "USD"],
  [/\beur\b|€/i, "EUR"],
  [/\bgbp\b|£/i, "GBP"],
  [/\bsgd\b|s\$/i, "SGD"],
  [/\bmyr\b|\brm\b/i, "MYR"],
];

function scale(raw: string, suffix: string | undefined): number {
  const n = parseFloat(raw.replace(/,/g, "").replace(/\.(?=\d{3}(\D|$))/g, ""));
  if (!suffix) return n;
  const s = suffix.toLowerCase();
  if (s === "k" || s === "rb" || s === "ribu") return n * 1_000;
  if (["m", "mn", "million", "jt", "juta"].includes(s)) return n * 1_000_000;
  if (["b", "bn", "billion", "miliar"].includes(s)) return n * 1_000_000_000;
  return n;
}

export function parseSalary(input?: string | null): BaseSalaryLd | null {
  if (!input) return null;
  const text = input.trim();
  const currency = CURRENCIES.find(([re]) => re.test(text))?.[1];
  if (!currency) return null;

  const matches = [
    ...text.matchAll(/(\d[\d.,]*)\s*(k|rb|ribu|jt|juta|million|mn|m|billion|bn|miliar)?(?![a-z])/gi),
  ];
  const nums = matches.map((m) => scale(m[1], m[2])).filter((n) => Number.isFinite(n) && n > 0);
  if (nums.length === 0) return null;

  // "8-12 jt": a suffix on the last number applies to the first one when it has none
  const lastSuffix = matches[matches.length - 1]?.[2];
  if (nums.length >= 2 && lastSuffix && !matches[0][2]) nums[0] = scale(matches[0][1], lastSuffix);

  const lower = text.toLowerCase();
  const unitText = /year|annual|yr|tahun/.test(lower)
    ? "YEAR"
    : /hour|jam|hr\b/.test(lower)
      ? "HOUR"
      : /week|minggu/.test(lower)
        ? "WEEK"
        : /day|hari/.test(lower)
          ? "DAY"
          : "MONTH";

  const [min, max] = [Math.min(...nums.slice(0, 2)), Math.max(...nums.slice(0, 2))];
  return {
    "@type": "MonetaryAmount",
    currency,
    value:
      nums.length >= 2 && min !== max
        ? { "@type": "QuantitativeValue", minValue: min, maxValue: max, unitText }
        : { "@type": "QuantitativeValue", value: min, unitText },
  };
}
