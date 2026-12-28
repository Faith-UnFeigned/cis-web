import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import type { Font } from "satori";

const nodeRequire = createRequire(import.meta.url);

/** Each file has only some letters, so each gets a name of its own to fall back through. */
function loadFamily(packageName: string, subsets: string[]): { family: string; fonts: Font[] } {
  const getName = (subset: string) => `${packageName} ${subset}`;
  return {
    family: subsets.map(getName).join(", "),
    fonts: subsets.flatMap((subset) =>
      ([500, 700] as const).map((weight) => ({
        name: getName(subset),
        weight,
        data: readFileSync(
          nodeRequire.resolve(`@fontsource/${packageName}/files/${packageName}-${subset}-${weight}-normal.woff`),
        ),
      })),
    ),
  };
}

const INSTRUMENT_SANS = loadFamily("instrument-sans", ["latin", "latin-ext"]);
const INTER = loadFamily("inter", ["latin", "latin-ext", "cyrillic", "cyrillic-ext", "greek", "greek-ext", "vietnamese"]);
export const FONTS = [...INSTRUMENT_SANS.fonts, ...INTER.fonts];
export const INSTRUMENT_SANS_FAMILY = INSTRUMENT_SANS.family;
export const INTER_FAMILY = INTER.family;
