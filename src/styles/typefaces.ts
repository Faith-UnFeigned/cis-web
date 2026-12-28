export interface Typeface {
  id: string;
  name: string;
  family: string;
  weight: number;
  letterSpacing: string;
  /** Evens out how large each typeface looks at the same font size. */
  scale: number;
  lineHeight: number;
}

const SANS = '"Instrument Sans", Inter, sans-serif';
const GENTIUM = '"Gentium Plus", Georgia, serif';
const NOTO_SERIF = '"Noto Serif", Georgia, serif';
const ANDIKA = "Andika, Verdana, sans-serif";

/** Typefaces for lyrics on the hymn page. The first is the default. */
export const READING_TYPEFACES: Typeface[] = [
  { id: "instrument-sans", name: "Instrument Sans", family: SANS, weight: 600, letterSpacing: "-0.015em", scale: 1, lineHeight: 1.42 },
  { id: "gentium", name: "Gentium", family: GENTIUM, weight: 400, letterSpacing: "0", scale: 1.14, lineHeight: 1.42 },
  { id: "noto-serif", name: "Noto Serif", family: NOTO_SERIF, weight: 500, letterSpacing: "-0.005em", scale: 0.96, lineHeight: 1.42 },
  { id: "andika", name: "Andika", family: ANDIKA, weight: 400, letterSpacing: "0", scale: 0.98, lineHeight: 1.42 },
];

/** Typefaces for lyrics in the Present view. The first is the default. */
export const STAGE_TYPEFACES: Typeface[] = [
  { id: "eb-garamond", name: "EB Garamond", family: '"EB Garamond", Garamond, Georgia, serif', weight: 500, letterSpacing: "-0.012em", scale: 1.14, lineHeight: 1.16 },
  { id: "instrument-sans", name: "Instrument Sans", family: SANS, weight: 700, letterSpacing: "-0.032em", scale: 1, lineHeight: 1.18 },
  { id: "gentium", name: "Gentium", family: GENTIUM, weight: 400, letterSpacing: "-0.01em", scale: 1.08, lineHeight: 1.26 },
  { id: "noto-serif", name: "Noto Serif", family: NOTO_SERIF, weight: 500, letterSpacing: "-0.02em", scale: 0.92, lineHeight: 1.26 },
  { id: "andika", name: "Andika", family: ANDIKA, weight: 400, letterSpacing: "-0.01em", scale: 0.92, lineHeight: 1.36 },
];

/**
 * Hymnals with letters that Instrument Sans doesn't have. Their lyrics use
 * Inter instead, so that one word never mixes two typefaces.
 */
const HYMNALS_NEEDING_INTER = new Set(["venda", "gikuyu", "ru", "twi"]);

/** The interface typeface for text in this hymnal's language, such as titles. */
export const getInterfaceFont = (hymnalKey: string) =>
  HYMNALS_NEEDING_INTER.has(hymnalKey) ? "Inter, sans-serif" : "var(--cis-font)";

export function findTypeface(typefaces: Typeface[], id: string, hymnalKey: string): Typeface {
  const typeface = typefaces.find((entry) => entry.id === id) ?? typefaces[0];
  return typeface.id === "instrument-sans" && HYMNALS_NEEDING_INTER.has(hymnalKey)
    ? { ...typeface, family: getInterfaceFont(hymnalKey) }
    : typeface;
}
