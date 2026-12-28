import { SITE_NAME, type PageMeta } from "../src/data/pageMeta";
import { PREVIEW_HEIGHT, PREVIEW_WIDTH } from "./previewImage";

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The tags that search engines and link previews read. */
export function getMetaTags(
  { path, title, description }: PageMeta,
  { siteUrl, image, isFallback = false }: { siteUrl: string; image?: string; isFallback?: boolean },
): string {
  const url = siteUrl + path;
  const imageUrl = image && `${url.replace(/\/$/, "")}/${image}`;
  const meta = (key: "name" | "property", name: string, content: string | number) =>
    `<meta ${key}="${name}" content="${escape(String(content))}" />`;

  return [
    `<title>${escape(title)}</title>`,
    meta("name", "description", description),
    ...(isFallback ? [] : [`<link rel="canonical" href="${escape(url)}" />`, meta("property", "og:url", url)]),
    meta("property", "og:type", "website"),
    meta("property", "og:site_name", SITE_NAME),
    meta("property", "og:title", title),
    meta("property", "og:description", description),
    ...(imageUrl
      ? [
          meta("property", "og:image", imageUrl),
          meta("property", "og:image:type", "image/png"),
          meta("property", "og:image:width", PREVIEW_WIDTH),
          meta("property", "og:image:height", PREVIEW_HEIGHT),
          meta("property", "og:image:alt", title),
          meta("name", "twitter:card", "summary_large_image"),
        ]
      : []),
  ].join("\n        ");
}

export function getSitemap(siteUrl: string, paths: string[]): string {
  const urls = paths.map((path) => `<url><loc>${escape(encodeURI(siteUrl + path))}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;
}

export const getRobots = (siteUrl: string) => `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
