import { FEATURED_HYMNAL_KEYS } from "../data/hymnalsConfig";
import { fold } from "./fold";
import type { HymnalConfig } from "./types";

/** English and other common names, so "Russian" finds a hymnal listed in Russian. */
const LANGUAGE_ALIASES: Record<string, string> = {
  pt: "Portuguese Português",
  es: "Spanish",
  dg: "French",
  ru: "Russian",
  ndebele: "Zulu",
  tswana: "Setswana",
  sotho: "Sesotho",
  venda: "Tshivenda",
  xhosa: "Xhosa",
  xitsonga: "Tsonga",
  gikuyu: "Gikuyu",
  abagusii: "Kisii Ekegusii",
  dholuo: "Luo",
  kinyarwanda: "Rwanda",
  tumbuka: "Chitumbuka",
  sepedi: "Northern Sotho Pedi",
  icibemba: "Bemba",
  twi: "Akan",
  luganda: "Ganda",
  silozi: "Lozi",
};

/** Featured hymnals first, then the rest by title. */
export function sortHymnals(hymnals: HymnalConfig[]): HymnalConfig[] {
  const rank = ({ key }: HymnalConfig) => {
    const position = FEATURED_HYMNAL_KEYS.indexOf(key);
    return position === -1 ? FEATURED_HYMNAL_KEYS.length : position;
  };
  return [...hymnals].sort((a, b) => rank(a) - rank(b) || (a.title < b.title ? -1 : 1));
}

/** Hymnals whose title or language contains every word of the text. */
export function filterHymnals(hymnals: HymnalConfig[], text: string): HymnalConfig[] {
  const words = fold(text).split(/\s+/).filter(Boolean);
  return hymnals.filter(({ key, title, language }) => {
    const searchable = fold(`${title} ${language} ${LANGUAGE_ALIASES[key] ?? ""}`);
    return words.every((word) => searchable.includes(word));
  });
}
