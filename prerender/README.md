# Link previews and SEO

Apps that preview a link, and some search engines, read a page's HTML without
running the app. So after `vite build`, the plugin in this folder writes:

| File | What it is |
| --- | --- |
| `songs/shona/1/index.html`, one for each hymn, page and blog post | The app's `index.html` with that page's own title, description and image |
| `songs/shona/1/preview.png`, next to it | The image for its link preview |
| `songs/shona/999/index.html`, for numbers without a hymn | A copy of the home page's file, which opens the app |
| `sitemap.xml`, `robots.txt` | For search engines |

The list of hymnals and hymns comes from the content API. If the API can't be
reached, the build fails and Render keeps the site that is already live.

**A hymn that is added or renamed in the API gets its own preview at the next
deploy.** Until then a new hymn works, but previews like the home page. To
update without a code change, choose "Manual Deploy" in Render.

## Rules on Render

Render only looks for `songs/shona/1/index.html` when the address ends in a
slash, so the static site needs these under **Redirects/Rewrites**, in this order
and all with the action **Rewrite**:

| Source | Destination |
| --- | --- |
| `/songs/:hymnal/:number` | `/songs/:hymnal/:number/index.html` |
| `/blog` | `/blog/index.html` |
| `/blog/:post` | `/blog/:post/index.html` |
| `/support` | `/support/index.html` |
| `/privacy-policy` | `/privacy-policy/index.html` |
| `/terms` | `/terms/index.html` |
| `/*` | `/index.html` |

Without the ones above `/*`, the pages work but preview like the home page.

With the first one, an address without a file is a **blank page**. The build
covers every number up to 999, so this leaves higher numbers and hymnals that the
build doesn't know. **After adding a hymnal to the API, deploy the site.** A blog address without a post is
blank in the same way.

A blog post whose day hasn't come has its files too, but it isn't in the sitemap
until the first deploy after that day.

## I want to change…

| What | Where |
| --- | --- |
| The title and description of a page or of hymns | `src/data/pageMeta.ts` |
| The title and summary of a blog post | `src/data/posts.ts` |
| How the images look | `previewImage.tsx` |
| The tags in the HTML | `html.ts` |
| What gets written, and the site's address | `plugin.ts` |

The images use the dark colors and dot art of the hymn page's banner. If the
banner's design changes, change `previewImage.tsx` too.

## Good to know

- All the images take 2 to 3 minutes, so only Render makes them all. Builds
  anywhere else make one for each hymnal. To make them all, run
  `RENDER=true npm run build`.
- On a pull request's preview site the links use that site's address, so you can
  paste one into a chat to try it. Render keeps preview sites out of search results.
- Keep hymn files in folders with an `index.html`. Render serves a file without
  an extension as a download.
- Apps keep the previews they have seen. To check a change, use
  [Facebook's Sharing Debugger](https://developers.facebook.com/tools/debug/),
  or add `?1` to the link.
