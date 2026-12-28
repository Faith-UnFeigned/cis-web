/** Book cover colors, by hymnal key. All are dark enough for white lines. */
const COVER_COLORS: Record<string, string> = {
  sdah: "#2F557F",
  english: "#7A263A",
  shona: "#805438",
  ndebele: "#A84B36",
  swahili: "#3F7045",
  chichewa: "#2F6385",
  tswana: "#9A6028",
  sotho: "#52427A",
  tonga: "#26766F",
  venda: "#75509A",
  xhosa: "#364F7D",
  xitsonga: "#873F67",
  gikuyu: "#6C6F2B",
  abagusii: "#8B3C4A",
  dholuo: "#436E8B",
  kinyarwanda: "#596A3D",
  pt: "#1F696D",
  es: "#303238",
  dg: "#9A5C2F",
  ru: "#673F73",
  tumbuka: "#3F7459",
  sepedi: "#8E5966",
  icibemba: "#8A6233",
  afrikaans: "#8C5A2B",
  twi: "#8F6030",
  luganda: "#2E6B5E",
  silozi: "#7B4B3A",
};

const FALLBACK_COLORS = Object.values(COVER_COLORS);

/** A hymnal added to the API later still gets a cover, always the same one. */
export function getCoverColor(hymnalKey: string): string {
  const known = COVER_COLORS[hymnalKey];
  if (known) return known;
  const sum = [...hymnalKey].reduce((total, letter) => total + letter.charCodeAt(0), 0);
  return FALLBACK_COLORS[sum % FALLBACK_COLORS.length];
}
