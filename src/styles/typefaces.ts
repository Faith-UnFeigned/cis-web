/** How a typeface is set in one place. */
interface TextStyle {
  weight: number;
  letterSpacing: string;
  /** Evens out how large each typeface looks at the same font size. */
  scale: number;
  lineHeight: number;
}

interface TypefaceOption {
  id: string;
  name: string;
  family: string;
  /** Takes over for whole hymnals, so that one word never mixes two typefaces. */
  substitute?: { hymnals: string[]; family: string };
  /** On the hymn page. */
  reading: TextStyle;
  /** In the Present view and the hymn of the day. */
  stage: TextStyle;
}

export type Typeface = { family: string } & TextStyle;

const EB_GARAMOND = '"EB Garamond", "Noto Serif", Garamond, serif';
const GOOGLE_SANS = '"Google Sans", Inter, sans-serif';

/**
 * Typefaces for lyrics, in the order of the mobile app's menu. SN Pro and
 * Rubik stand in for SF Rounded and Proxima Nova Soft, which can't be used on
 * the web. The weights have to be in the font link in `index.html`.
 */
export const TYPEFACES: TypefaceOption[] = [
  {
    id: "sn-pro",
    name: "SN Pro",
    family: '"SN Pro", sans-serif',
    substitute: { hymnals: ["twi"], family: GOOGLE_SANS },
    reading: { weight: 500, letterSpacing: "-0.01em", scale: 1.04, lineHeight: 1.42 },
    stage: { weight: 700, letterSpacing: "-0.02em", scale: 1, lineHeight: 1.2 },
  },
  {
    id: "rubik",
    name: "Rubik",
    family: "Rubik, sans-serif",
    substitute: { hymnals: ["twi"], family: GOOGLE_SANS },
    reading: { weight: 400, letterSpacing: "-0.005em", scale: 0.97, lineHeight: 1.45 },
    stage: { weight: 600, letterSpacing: "-0.02em", scale: 0.94, lineHeight: 1.24 },
  },
  {
    id: "lato",
    name: "Lato",
    // Carlito is drawn from Lato and has the letters it lacks.
    family: "Lato, Carlito, sans-serif",
    substitute: { hymnals: ["ru", "gikuyu", "twi"], family: "Carlito, sans-serif" },
    reading: { weight: 400, letterSpacing: "0", scale: 1.02, lineHeight: 1.42 },
    stage: { weight: 700, letterSpacing: "-0.015em", scale: 0.97, lineHeight: 1.22 },
  },
  {
    id: "google-sans",
    name: "Google Sans",
    family: GOOGLE_SANS,
    reading: { weight: 500, letterSpacing: "-0.005em", scale: 1, lineHeight: 1.42 },
    stage: { weight: 700, letterSpacing: "-0.02em", scale: 0.96, lineHeight: 1.22 },
  },
  {
    id: "eb-garamond",
    name: "EB Garamond",
    family: EB_GARAMOND,
    reading: { weight: 500, letterSpacing: "-0.005em", scale: 1.22, lineHeight: 1.3 },
    stage: { weight: 500, letterSpacing: "-0.012em", scale: 1.14, lineHeight: 1.16 },
  },
  {
    id: "cormorant-garamond",
    name: "Cormorant Garamond",
    family: '"Cormorant Garamond", Garamond, serif',
    substitute: { hymnals: ["twi"], family: EB_GARAMOND },
    reading: { weight: 600, letterSpacing: "-0.005em", scale: 1.27, lineHeight: 1.26 },
    stage: { weight: 600, letterSpacing: "-0.012em", scale: 1.2, lineHeight: 1.12 },
  },
  {
    id: "baskerville",
    name: "Baskerville",
    family: '"Libre Baskerville", Baskerville, serif',
    substitute: { hymnals: ["ru", "twi"], family: '"Noto Serif", serif' },
    reading: { weight: 400, letterSpacing: "-0.01em", scale: 0.92, lineHeight: 1.54 },
    stage: { weight: 400, letterSpacing: "-0.025em", scale: 0.86, lineHeight: 1.36 },
  },
];

export const DEFAULT_TYPEFACE_ID = "eb-garamond";

/** The saved typeface, or the default if it is no longer offered. */
export const getTypefaceId = (savedId: string) =>
  TYPEFACES.some(({ id }) => id === savedId) ? savedId : DEFAULT_TYPEFACE_ID;

/** The typeface for a hymnal's lyrics, with its style for the place they are shown. */
export function findTypeface(savedId: string, hymnalKey: string, place: "reading" | "stage"): Typeface {
  const id = getTypefaceId(savedId);
  const typeface = TYPEFACES.find((entry) => entry.id === id) ?? TYPEFACES[0];
  const { substitute } = typeface;
  const family = substitute?.hymnals.includes(hymnalKey) ? substitute.family : typeface.family;
  return { family, ...typeface[place] };
}

/** Choices for a typeface menu, each shown in itself. */
export const TYPEFACE_OPTIONS = TYPEFACES.map(({ id, name, family, reading }) => ({
  value: id,
  label: name,
  font: { fontFamily: family, fontWeight: reading.weight },
}));

/** Hymnals with letters that Instrument Sans, the interface typeface, doesn't have. */
const HYMNALS_NEEDING_INTER = new Set(["venda", "gikuyu", "ru", "twi"]);

export const needsInter = (hymnalKey: string) => HYMNALS_NEEDING_INTER.has(hymnalKey);

/** The interface typeface for text in this hymnal's language, such as titles. */
export const getInterfaceFont = (hymnalKey: string) =>
  needsInter(hymnalKey) ? "Inter, sans-serif" : "var(--cis-font)";
