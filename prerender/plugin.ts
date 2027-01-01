import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Plugin } from "vite";

import { catalogIndexPath, fetchHymnals, getJson, parseHymnIndex } from "../src/api/contentApi";
import { getSongUrl, HYMNAL_KEY_ALIASES } from "../src/data/hymnalsConfig";
import { getHymnMeta, getShortHymnTitle, PAGES, SITE_NAME, type PageMeta } from "../src/data/pageMeta";
import { getPostMeta, getPosts, getToday } from "../src/data/posts";
import type { HymnalConfig, HymnSummary } from "../src/utils/types";
import { getMetaTags, getRobots, getSitemap } from "./html";
import { renderHymnImage, renderPageImage } from "./previewImage";

const LIVE_SITE_URL = "https://www.christinsong.app";
const PLACEHOLDER = "<!--page-meta-->";
const IMAGE_NAME = "preview.png";
const API_ATTEMPTS = 3;
/** Every hymnal gets a file for each number up to this, even where there is no hymn. */
const LAST_SPARE_NUMBER = 999;
/** Each waits on other threads for part of its work, so a few can overlap. */
const IMAGES_AT_ONCE = 8;

const isOnRender = process.env.RENDER === "true";
/** A pull request's preview has its own address, so its link previews can be tried out. */
const isPullRequest = process.env.IS_PULL_REQUEST === "true" && Boolean(process.env.RENDER_EXTERNAL_URL);
const siteUrl = isPullRequest ? process.env.RENDER_EXTERNAL_URL! : LIVE_SITE_URL;

type Hymnal = HymnalConfig & { hymns: HymnSummary[] };

async function retry<T>(request: () => Promise<T>): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await request();
    } catch (error) {
      if (attempt === API_ATTEMPTS) throw error;
      await new Promise((resolve) => setTimeout(resolve, attempt * 2000));
    }
  }
}

async function loadHymnals(): Promise<Hymnal[]> {
  const hymnals = await retry(() => fetchHymnals());
  return Promise.all(
    hymnals.map(async (hymnal) => ({
      ...hymnal,
      hymns: parseHymnIndex(await retry(() => getJson(catalogIndexPath(hymnal.key)))),
    })),
  );
}

/** Runs the tasks a few at a time. */
async function runAll(tasks: (() => Promise<void>)[]) {
  const queue = tasks.values();
  await Promise.all(
    Array.from({ length: IMAGES_AT_ONCE }, async () => {
      for (const task of queue) await task();
    }),
  );
}

/**
 * Gives every page and hymn its own HTML file and preview image, and writes
 * the sitemap and robots.txt. See README.md in this folder.
 */
export function prerender(): Plugin {
  let outDir = "dist";

  return {
    name: "prerender",
    config: (_, { command }) =>
      command === "build"
        ? {
            define: {
              "import.meta.env.VITE_SITE_URL": JSON.stringify(siteUrl),
              // Lets a post be read on the pull request's preview before its day.
              "import.meta.env.VITE_SHOW_UPCOMING_POSTS": JSON.stringify(String(isPullRequest)),
            },
          }
        : undefined,
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    transformIndexHtml: {
      order: "post",
      // The build fills these in below, once for each page.
      handler: (html, { server }) => (server ? html.replace(PLACEHOLDER, getMetaTags(PAGES.home, { siteUrl: "" })) : html),
    },
    async writeBundle() {
      const template = await readFile(path.join(outDir, "index.html"), "utf8");
      if (!template.includes(PLACEHOLDER)) throw new Error(`index.html has no ${PLACEHOLDER}`);

      const writeImage = async (page: PageMeta, image: Promise<Buffer>) =>
        writeFile(path.join(outDir, page.path, IMAGE_NAME), await image);
      const writePage = async (page: PageMeta) => {
        const folder = path.join(outDir, page.path);
        await mkdir(folder, { recursive: true });
        // Render also answers with the home page's file for any address without
        // a file, so that one can't claim to be the page at "/".
        const tags = getMetaTags(page, { siteUrl, image: IMAGE_NAME, isFallback: page.path === "/" });
        await writeFile(path.join(folder, "index.html"), template.replace(PLACEHOLDER, () => tags));
      };

      for (const page of Object.values(PAGES)) {
        await writePage(page);
        await writeImage(page, renderPageImage({ heading: page.heading, subtitle: SITE_NAME }));
      }

      // Also the posts whose day hasn't come, so they work then without a new deploy.
      for (const post of getPosts(null)) {
        const page = getPostMeta(post);
        await writePage(page);
        await writeImage(page, renderPageImage({ heading: post.title, subtitle: `${SITE_NAME} blog` }));
      }
      const postPages = getPosts(isPullRequest ? null : getToday()).map(getPostMeta);

      const hymnals = await loadHymnals();
      const hymnPages: PageMeta[] = [];
      const imageTasks: (() => Promise<void>)[] = [];
      for (const hymnal of hymnals) {
        for (const [index, hymn] of hymnal.hymns.entries()) {
          const page = getHymnMeta(hymnal, hymn.number, hymn.title);
          await writePage(page);
          hymnPages.push(page);
          // All the images take minutes, so other builds make one for each hymnal.
          if (!isOnRender && index > 0) continue;
          imageTasks.push(() =>
            writeImage(
              page,
              renderHymnImage({
                number: hymn.number,
                title: getShortHymnTitle(hymn.title),
                hymnalKey: hymnal.key,
                hymnalTitle: hymnal.title,
              }),
            ),
          );
        }
      }
      await runAll(imageTasks);

      // With Render's rule for hymns, an address without a file is a blank page
      // instead of the app. So numbers without a hymn get a copy of the home
      // page's file, for hymns added to the API after this build and for typos.
      const homeFile = await readFile(path.join(outDir, "index.html"));
      const written = new Set(hymnPages.map((page) => page.path));
      const keys = [...hymnals.map(({ key }) => key), ...Object.keys(HYMNAL_KEY_ALIASES)];
      for (const key of keys) {
        for (let number = 1; number <= LAST_SPARE_NUMBER; number++) {
          const sparePath = getSongUrl(key, number);
          if (written.has(sparePath)) continue;
          await mkdir(path.join(outDir, sparePath), { recursive: true });
          await writeFile(path.join(outDir, sparePath, "index.html"), homeFile);
        }
      }

      const paths = [...Object.values(PAGES), ...postPages, ...hymnPages].map((page) => page.path);
      await writeFile(path.join(outDir, "sitemap.xml"), getSitemap(siteUrl, paths));
      await writeFile(path.join(outDir, "robots.txt"), getRobots(siteUrl));
      console.log(`Wrote ${paths.length} pages and ${imageTasks.length} hymn preview images for ${siteUrl}`);
    },
  };
}
