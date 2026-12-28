import { readFileSync } from "node:fs";
import type { ReactNode } from "react";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";

import { needsInter } from "../src/styles/typefaces";
import { FONTS, INSTRUMENT_SANS_FAMILY, INTER_FAMILY } from "./fonts";
import { encodeGrayPng } from "./png";

/** The size that messaging apps and social networks ask for. */
export const PREVIEW_WIDTH = 1200;
export const PREVIEW_HEIGHT = 630;

// The dark colors in src/styles/tokens.css.
const CARD = "#121214";
const TEXT = "#f5f5f5";
const TEXT_SECONDARY = "#a3a3a3";
const TEXT_MUTED = "#8e8e93";
const DOTS = "#d6d6d6";

/** Longer titles are set smaller, to keep them to two lines. */
const LONG_TITLE_LENGTH = 34;

/** The dot art of the hymn page's banner, on its card. Brighter than there, as previews are shown small. */
const BACKGROUND = readFileSync("public/images/dots/staff.svg", "utf8")
  .replace(
    /<svg[^>]*>/,
    `<svg xmlns="http://www.w3.org/2000/svg" width="${PREVIEW_WIDTH}" height="${PREVIEW_HEIGHT}">
      <rect width="100%" height="100%" fill="${CARD}"/>
      <svg y="60" width="${PREVIEW_WIDTH}" height="450" viewBox="160 0 800 300" fill="none" stroke="${DOTS}" stroke-linecap="round" opacity="0.75">`,
  )
  .replace("</svg>", "</svg></svg>");

const LOGO = `data:image/png;base64,${readFileSync("public/apple-touch-icon.png", "base64")}`;

function PreviewCard({ top, title, subtitle, family }: { top: ReactNode; title: string; subtitle: string; family: string }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        padding: "68px 72px 60px",
        color: TEXT,
        fontFamily: family,
      }}
    >
      {top}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "block",
            fontSize: title.length > LONG_TITLE_LENGTH ? 74 : 90,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: "-0.035em",
            lineClamp: 3,
            textWrap: "balance",
          }}
        >
          {title}
        </div>
        <div style={{ marginTop: 20, fontSize: 36, fontWeight: 500, color: TEXT_SECONDARY }}>{subtitle}</div>
      </div>
    </div>
  );
}

const renderSvg = (card: ReactNode) =>
  satori(card, {
    width: PREVIEW_WIDTH,
    height: PREVIEW_HEIGHT,
    fonts: FONTS,
    loadAdditionalAsset: async (_, text) => {
      console.warn(`No preview image font has these letters: ${text}`);
      return [];
    },
  });

const rasterize = (svg: string) => new Resvg(svg, { font: { loadSystemFonts: false } }).render();

const backgroundPixels = rasterize(BACKGROUND).pixels;

/** The hymn page's banner: number, title and hymnal. */
export async function renderHymnImage(hymn: {
  number: number;
  title: string;
  hymnalKey: string;
  hymnalTitle: string;
}): Promise<Buffer> {
  const text = rasterize(
    await renderSvg(
      <PreviewCard
        top={
          <div style={{ fontSize: 176, fontWeight: 700, lineHeight: 0.9, letterSpacing: "-0.05em", color: TEXT_MUTED }}>
            {String(hymn.number)}
          </div>
        }
        title={hymn.title}
        subtitle={hymn.hymnalTitle}
        family={needsInter(hymn.hymnalKey) ? INTER_FAMILY : `${INSTRUMENT_SANS_FAMILY}, ${INTER_FAMILY}`}
      />,
    ),
  ).pixels;

  // Everything is gray, so one color channel is enough. The background is
  // drawn once and the text laid over it, because the dots are slow to draw.
  const shades = new Uint8Array(PREVIEW_WIDTH * PREVIEW_HEIGHT);
  for (let pixel = 0; pixel < shades.length; pixel++) {
    const alpha = text[pixel * 4 + 3];
    // The text's own color already has its opacity worked in.
    shades[pixel] = text[pixel * 4] + (backgroundPixels[pixel * 4] * (255 - alpha)) / 255;
  }
  return encodeGrayPng(shades, PREVIEW_WIDTH, PREVIEW_HEIGHT);
}

/** The same card for a page that isn't a hymn, with the logo in place of the number. */
export async function renderPageImage({ heading, subtitle }: { heading: string; subtitle: string }): Promise<Buffer> {
  const svg = await renderSvg(
    <PreviewCard
      top={<img src={LOGO} width={132} height={132} style={{ borderRadius: 30 }} />}
      title={heading}
      subtitle={subtitle}
      family={INSTRUMENT_SANS_FAMILY}
    />,
  );
  return rasterize(BACKGROUND.replace(/<\/svg>\s*$/, `${svg}</svg>`)).asPng();
}
